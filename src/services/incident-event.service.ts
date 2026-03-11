import { IncidentEventRepository } from "../repositories/incident-event.repository";
import { IncidentEntity } from "../models/entities/incident.entity";
import { IncidentEventEntity } from "../models/entities/incident-event.entity";

export class IncidentEventService {
  constructor(private readonly incidentEventRepository: IncidentEventRepository) {}

  async registerIncidentCreated(incident: IncidentEntity): Promise<void> {
    await this.incidentEventRepository.create({
      incidentId: incident.id,
      eventType: "incident_created",
      payload: {
        id: incident.id,
        title: incident.title,
        description: incident.description,
        severity: incident.severity,
        status: incident.Status,
        serviceId: incident.serviceId,
      },
      createdAt: new Date(),
    });
  }

  async registerServiceCatalogSnapshot(params: {
    incidentId: string;
    serviceId: string;
    success: boolean;
    snapshot?: {
      ownerEmail: string;
      tier: string;
    };
    error?: {
      statusCode?: number;
      message: string;
    };
  }): Promise<void> {
    await this.incidentEventRepository.create({
      incidentId: params.incidentId,
      eventType: "service_catalog_snapshot",
      payload: {
        serviceId: params.serviceId,
        success: params.success,
        snapshot: params.snapshot ?? null,
        error: params.error ?? null,
      },
      createdAt: new Date(),
    });
  }

  async registerIncidentStatusChanged(params: { incidentId: string; previousStatus: string; newStatus: string }): Promise<void> {
    await this.incidentEventRepository.create({
      incidentId: params.incidentId,
      eventType: "incident_status_changed",
      payload: {
        previousStatus: params.previousStatus,
        newStatus: params.newStatus,
      },
      createdAt: new Date(),
    });
  }

  async getTimelineByIncidentId(incidentId: string): Promise<IncidentEventEntity[]> {
    return await this.incidentEventRepository.findByIncidentId(incidentId);
  }
}
