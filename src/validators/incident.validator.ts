import { z } from "zod";
import { IncidentSeverity } from "../models/enums/incident-severity.enum";
import { IncidentStatus } from "../models/enums/incident-status.enum";

export const createIncidentSchema = z.object({
  title: z.string().trim().min(3).max(200),
  description: z.string().trim().min(3).max(2000),
  severity: z.nativeEnum(IncidentSeverity),
  serviceId: z.string().trim().min(2).max(100),
});

export const listIncidentsSchema = z.object({
  status: z.nativeEnum(IncidentStatus).optional(),
  severity: z.nativeEnum(IncidentSeverity).optional(),
  serviceId: z.string().trim().min(1).max(100).optional(),
  q: z.string().trim().min(1).max(200).optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(10),
  sort: z.enum(["createdAt_desc", "createdAt_asc"]).default("createdAt_desc"),
});
export const updateIncidentStatusSchema = z.object({
  status: z.nativeEnum(IncidentStatus),
});

export type CreateIncidentInput = z.infer<typeof createIncidentSchema>;
export type ListIncidentsInput = z.infer<typeof listIncidentsSchema>;
export type UpdateIncidentStatusInput = z.infer<typeof updateIncidentStatusSchema>;
