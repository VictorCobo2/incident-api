import { MongoClient, Db, Collection } from 'mongodb';

const MONGO_DB_NAME = process.env.MONGO_DB_NAME || 'incident_management';
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017';

let client: MongoClient | null = null;
let db: Db | null = null;

export async function connectMongo(): Promise<Db> {
  if (db) return db;

  client = new MongoClient(MONGO_URI);
  await client.connect();

  db = client.db(MONGO_DB_NAME);
  console.log('MongoDB connected');

  return db;
}

export async function getMongoDb(): Promise<Db> {
  if (db) return db;
  return await connectMongo();
}

export async function getIncidentEventsCollection(): Promise<Collection> {
  const database = await getMongoDb();
  return database.collection('incident_events');
}