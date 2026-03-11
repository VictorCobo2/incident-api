import { IncidentSeverity } from '../enums/incident-severity.enum';

export interface CreateIncidentDto {
  title: string;
  description: string;
  severity: IncidentSeverity;
  serviceId: string;
}