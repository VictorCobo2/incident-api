import { getIncidentEventsCollection } from "../config/mongo";
import { IncidentEventEntity } from "../models/entities/incident-event.entity";

export class IncidentEventRepository {
  async create(event: IncidentEventEntity): Promise<IncidentEventEntity> {
    const collection = await getIncidentEventsCollection();

    await collection.insertOne({
      incidentId: event.incidentId,
      eventType: event.eventType,
      payload: event.payload,
      createdAt: event.createdAt,
    });

    return event;
  }

  async findByIncidentId(incidentId: string): Promise<IncidentEventEntity[]> {
    const collection = await getIncidentEventsCollection();

    const events = await collection
      .find({ incidentId })
      .sort({ createdAt: 1 })
      .project({
        _id: 0,
        incidentId: 1,
        eventType: 1,
        payload: 1,
        createdAt: 1,
      })
      .toArray();

    return events as IncidentEventEntity[];
  }
}
