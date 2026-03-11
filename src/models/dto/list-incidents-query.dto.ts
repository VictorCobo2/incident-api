import { IncidentSeverity } from '../enums/incident-severity.enum';
import { IncidentStatus } from '../enums/incident-status.enum';

export type IncidentSort = 'createdAt_desc' | 'createdAt_asc';

export interface ListIncidentsQueryDto {
  status?: IncidentStatus;
  severity?: IncidentSeverity;
  serviceId?: string;
  q?: string;
  page: number;
  pageSize: number;
  sort: IncidentSort;
}

export interface PaginatedIncidentsResult<T> {
  data: T[];
  meta: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
    sort: IncidentSort;
  };
}