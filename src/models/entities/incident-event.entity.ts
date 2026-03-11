export interface IncidentEventEntity {
  incidentId: string;
  eventType:
    | 'incident_created'
    | 'service_catalog_snapshot'
    | 'incident_status_changed';
  payload: Record<string, unknown>;
  createdAt: Date;
}