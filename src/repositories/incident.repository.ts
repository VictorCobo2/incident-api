import { getSqlPool, sql } from "../config/sqlserver";
import { IncidentEntity } from "../models/entities/incident.entity";
import { ListIncidentsQueryDto, PaginatedIncidentsResult } from "../models/dto/list-incidents-query.dto";

export class IncidentRepository {
  async create(incident: IncidentEntity): Promise<IncidentEntity> {
    const pool = await getSqlPool();

    await pool
      .request()
      .input("Id", sql.UniqueIdentifier, incident.id)
      .input("Title", sql.NVarChar(200), incident.title)
      .input("Description", sql.NVarChar(sql.MAX), incident.description)
      .input("Severity", sql.VarChar(20), incident.severity)
      .input("Status", sql.VarChar(20), incident.Status)
      .input("ServiceId", sql.VarChar(100), incident.serviceId)
      .input("CreatedAt", sql.DateTime2, incident.createdAt)
      .input("UpdatedAt", sql.DateTime2, incident.updatedAt).query(`
        INSERT INTO Incidents (
          Id,
          Title,
          Description,
          Severity,
          Status,
          ServiceId,
          CreatedAt,
          UpdatedAt
        )
        VALUES (
          @Id,
          @Title,
          @Description,
          @Severity,
          @Status,
          @ServiceId,
          @CreatedAt,
          @UpdatedAt
        )
      `);

    return incident;
  }

  async findAll(filters: ListIncidentsQueryDto): Promise<PaginatedIncidentsResult<IncidentEntity>> {
    const pool = await getSqlPool();
    const offset = (filters.page - 1) * filters.pageSize;
    const orderDirection = filters.sort === "createdAt_asc" ? "ASC" : "DESC";

    const whereClauses: string[] = [];
    const request = pool.request();

    if (filters.status) {
      whereClauses.push("Status = @Status");
      request.input("Status", sql.VarChar(20), filters.status);
    }

    if (filters.severity) {
      whereClauses.push("Severity = @Severity");
      request.input("Severity", sql.VarChar(20), filters.severity);
    }

    if (filters.serviceId) {
      whereClauses.push("ServiceId = @ServiceId");
      request.input("ServiceId", sql.VarChar(100), filters.serviceId);
    }

    if (filters.q) {
      whereClauses.push("Title LIKE @Query");
      request.input("Query", sql.NVarChar(202), `%${filters.q}%`);
    }

    request.input("Offset", sql.Int, offset);
    request.input("PageSize", sql.Int, filters.pageSize);

    const whereSql = whereClauses.length > 0 ? `WHERE ${whereClauses.join(" AND ")}` : "";

    const query = `
      SELECT
        Id,
        Title,
        Description,
        Severity,
        Status,
        ServiceId,
        CreatedAt,
        UpdatedAt
      FROM Incidents
      ${whereSql}
      ORDER BY CreatedAt ${orderDirection}
      OFFSET @Offset ROWS
      FETCH NEXT @PageSize ROWS ONLY;

      SELECT COUNT(1) AS Total
      FROM Incidents
      ${whereSql};
    `;

    const result = await request.query(query);

    const recordsets = result.recordsets as unknown as [IncidentEntity[], Array<{ Total: number }>];

    const incidents = recordsets[0];
    const total = recordsets[1][0]?.Total ?? 0;

    return {
      data: incidents,
      meta: {
        page: filters.page,
        pageSize: filters.pageSize,
        total,
        totalPages: Math.ceil(total / filters.pageSize),
        sort: filters.sort,
      },
    };
  }

  async findById(id: string): Promise<IncidentEntity | null> {
    const pool = await getSqlPool();

    const result = await pool.request().input("Id", sql.UniqueIdentifier, id).query(`
        SELECT
          Id,
          Title,
          Description,
          Severity,
          Status,
          ServiceId,
          CreatedAt,
          UpdatedAt
        FROM Incidents
        WHERE Id = @Id
      `);

    const incident = result.recordset[0] as IncidentEntity | undefined;

    return incident ?? null;
  }

  async updateStatus(id: string, status: string): Promise<IncidentEntity | null> {
    const pool = await getSqlPool();
    const updatedAt = new Date();

    const result = await pool.request().input("Id", sql.UniqueIdentifier, id).input("Status", sql.VarChar(20), status).input("UpdatedAt", sql.DateTime2, updatedAt).query(`
        UPDATE Incidents
        SET
          Status = @Status,
          UpdatedAt = @UpdatedAt
        WHERE Id = @Id;

        SELECT
          Id,
          Title,
          Description,
          Severity,
          Status,
          ServiceId,
          CreatedAt,
          UpdatedAt
        FROM Incidents
        WHERE Id = @Id
      `);

    const record = result.recordset[0];
    return record ? this.mapIncidentRecord(record) : null;
  }

  private mapIncidentRecord(record: any): IncidentEntity {
    return {
      id: record.Id,
      title: record.Title,
      description: record.Description,
      severity: record.Severity,
      Status: record.Status,
      serviceId: record.ServiceId,
      createdAt: record.CreatedAt,
      updatedAt: record.UpdatedAt,
    };
  }
}
