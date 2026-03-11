import { IncidentStatus } from '../enums/incident-status.enum';

export interface UpdateIncidentStatusDto {
  status: IncidentStatus;
}