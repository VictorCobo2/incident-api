import { randomUUID } from "crypto";
import { IncidentRepository } from "../repositories/incident.repository";
import { CreateIncidentDto } from "../models/dto/create-incident.dto";
import { IncidentEntity } from "../models/entities/incident.entity";
import { IncidentStatus } from "../models/enums/incident-status.enum";
import { IncidentEventService } from "./incident-event.service";
import { ServiceCatalogService } from "./service-catalog.service";
import { AppError } from "../helpers/app-error";
import { ListIncidentsQueryDto, PaginatedIncidentsResult } from "../models/dto/list-incidents-query.dto";
import { GetIncidentDetailResponseDto } from "../models/dto/get-incident-detail.dto";

export class IncidentService {
  constructor(
    private readonly incidentRepository: IncidentRepository,
    private readonly incidentEventService: IncidentEventService,
    private readonly serviceCatalogService: ServiceCatalogService,
  ) {}

  async createIncident(payload: CreateIncidentDto): Promise<IncidentEntity> {
    const serviceCatalogResult = await this.serviceCatalogService.getServiceById(payload.serviceId);

    const now = new Date();

    const incident: IncidentEntity = {
      id: randomUUID(),
      title: payload.title,
      description: payload.description,
      severity: payload.severity,
      Status: IncidentStatus.OPEN,
      serviceId: payload.serviceId,
      createdAt: now,
      updatedAt: now,
    };

    const createdIncident = await this.incidentRepository.create(incident);

    await this.incidentEventService.registerIncidentCreated(createdIncident);

    if (serviceCatalogResult.found) {
      await this.incidentEventService.registerServiceCatalogSnapshot({
        incidentId: createdIncident.id,
        serviceId: createdIncident.serviceId,
        success: true,
        snapshot: {
          ownerEmail: serviceCatalogResult.ownerEmail,
          tier: serviceCatalogResult.tier,
        },
      });
    } else {
      await this.incidentEventService.registerServiceCatalogSnapshot({
        incidentId: createdIncident.id,
        serviceId: createdIncident.serviceId,
        success: false,
        error: {
          statusCode: serviceCatalogResult.error.statusCode,
          message: serviceCatalogResult.error.message,
        },
      });
    }

    return createdIncident;
  }

  async getIncidents(filters: ListIncidentsQueryDto): Promise<PaginatedIncidentsResult<IncidentEntity>> {
    return await this.incidentRepository.findAll(filters);
  }

  async getIncidentById(id: string): Promise<GetIncidentDetailResponseDto> {
    const incident = await this.incidentRepository.findById(id);

    if (!incident) {
      throw new AppError(`Incident with id '${id}' not found`, 404);
    }

    const timeline = await this.incidentEventService.getTimelineByIncidentId(id);

    return {
      incident,
      timeline,
    };
  }

  async updateIncidentStatus(id: string, status: IncidentStatus): Promise<IncidentEntity> {
    const existingIncident = await this.incidentRepository.findById(id);

    if (!existingIncident) {
      throw new AppError(`Incident with id '${id}' not found`, 404);
    }

    if (existingIncident.Status === status) {
      return existingIncident;
    }

    const previousStatus = existingIncident.Status;

    const updatedIncident = await this.incidentRepository.updateStatus(id, status);

    if (!updatedIncident) {
      throw new AppError(`Incident with id '${id}' not found`, 404);
    }

    await this.incidentEventService.registerIncidentStatusChanged({
      incidentId: id,
      previousStatus,
      newStatus: updatedIncident.Status,
    });

    return updatedIncident;
  }
}
