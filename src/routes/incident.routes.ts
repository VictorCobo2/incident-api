import { Router } from 'express';
import { IncidentRepository } from '../repositories/incident.repository';
import { IncidentEventRepository } from '../repositories/incident-event.repository';
import { IncidentService } from '../services/incident.service';
import { IncidentEventService } from '../services/incident-event.service';
import { IncidentController } from '../controllers/incident.controller';
import { ServiceCatalogService } from '../services/service-catalog.service';

const router = Router();

const incidentRepository = new IncidentRepository();
const incidentEventRepository = new IncidentEventRepository();

const incidentEventService = new IncidentEventService(incidentEventRepository);

const serviceCatalogService = new ServiceCatalogService(
  process.env.SERVICE_CATALOG_BASE_URL || 'http://localhost:4000',
  Number(process.env.SERVICE_CATALOG_TIMEOUT_MS || 3000),
);

const incidentService = new IncidentService(
  incidentRepository,
  incidentEventService,
  serviceCatalogService,
);

const incidentController = new IncidentController(incidentService);

router.post('/incidents', incidentController.createIncident);
router.get('/incidents', incidentController.getIncidents);
router.get('/incidents/:id', incidentController.getIncidentById);
router.patch('/incidents/:id/status', incidentController.updateIncidentStatus);

export default router;