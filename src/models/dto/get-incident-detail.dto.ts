import { IncidentEntity } from '../entities/incident.entity';
import { IncidentEventEntity } from '../entities/incident-event.entity';

export interface GetIncidentDetailResponseDto {
  incident: IncidentEntity;
  timeline: IncidentEventEntity[];
}