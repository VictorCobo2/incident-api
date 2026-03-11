import { Request, Response, NextFunction } from "express";
import { IncidentService } from "../services/incident.service";
import { createIncidentSchema } from "../validators/incident.validator";
import { listIncidentsSchema } from "../validators/incident.validator";
import { z } from "zod";
import { updateIncidentStatusSchema } from "../validators/incident.validator";

export class IncidentController {
  constructor(private readonly incidentService: IncidentService) {}

  createIncident = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const validatedBody = createIncidentSchema.parse(req.body);

      const incident = await this.incidentService.createIncident(validatedBody);

      return res.status(201).json({
        success: true,
        message: "Incident created successfully",
        data: incident,
      });
    } catch (error) {
      next(error);
    }
  };

  getIncidents = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const query = listIncidentsSchema.parse(req.query);

      const result = await this.incidentService.getIncidents(query);
      return res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  };

  getIncidentById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };

      const result = await this.incidentService.getIncidentById(id);

      return res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };

  updateIncidentStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = z.string().uuid().parse(req.params.id);
      const body = updateIncidentStatusSchema.parse(req.body);

      const incident = await this.incidentService.updateIncidentStatus(id, body.status);

      return res.status(200).json({
        success: true,
        message: "Incident status updated successfully",
        data: incident,
      });
    } catch (error) {
      next(error);
    }
  };
}
