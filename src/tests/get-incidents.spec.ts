import request from 'supertest';
import app from '../app';
import { IncidentService } from '../services/incident.service';

jest.mock('../services/incident.service');

describe('GET /api/incidents', () => {
  it('should return paginated incidents', async () => {
    const mockedGetIncidents = jest
      .spyOn(IncidentService.prototype, 'getIncidents')
      .mockResolvedValue({
        data: [
          {
            id: 'b301b143-12f4-4778-8b95-a950c25fdf16',
            title: 'Pago falla al confirmar',
            description: 'Error 500 intermitente',
            severity: 'HIGH',
            Status: 'OPEN',
            serviceId: 'payments-api',
            createdAt: new Date('2026-03-11T10:00:00.000Z'),
            updatedAt: new Date('2026-03-11T10:00:00.000Z'),
          },
        ],
        meta: {
          page: 1,
          pageSize: 10,
          total: 1,
          totalPages: 1,
          sort: 'createdAt_desc',
        },
      });

    const response = await request(app).get('/api/incidents');

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveLength(1);
    expect(response.body.meta).toEqual({
      page: 1,
      pageSize: 10,
      total: 1,
      totalPages: 1,
      sort: 'createdAt_desc',
    });

    expect(mockedGetIncidents).toHaveBeenCalled();
  });
});