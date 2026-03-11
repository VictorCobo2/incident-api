import { AppError } from '../helpers/app-error';

export interface ServiceCatalogSuccessResponse {
  found: true;
  ownerEmail: string;
  tier: string;
}

export interface ServiceCatalogNotFoundResponse {
  found: false;
  error: {
    statusCode: 404;
    message: string;
  };
}

export type ServiceCatalogLookupResult =
  | ServiceCatalogSuccessResponse
  | ServiceCatalogNotFoundResponse;

export class ServiceCatalogService {
  constructor(
    private readonly baseUrl: string,
    private readonly timeoutMs: number,
  ) {}

  async getServiceById(serviceId: string): Promise<ServiceCatalogLookupResult> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      const response = await fetch(`${this.baseUrl}/services/${serviceId}`, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
        },
        signal: controller.signal,
      });

      if (response.status === 404) {
        return {
          found: false,
          error: {
            statusCode: 404,
            message: `Service '${serviceId}' not found`,
          },
        };
      }

      if (!response.ok) {
        throw new AppError(
          `Service catalog request failed with status ${response.status}`,
          502,
        );
      }

      const data = (await response.json()) as {
        ownerEmail: string;
        tier: string;
      };

      return {
        found: true,
        ownerEmail: data.ownerEmail,
        tier: data.tier,
      };
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }

      if (error instanceof Error && error.name === 'AbortError') {
        throw new AppError('Service catalog request timed out', 504);
      }

      throw new AppError('Unexpected error while calling service catalog', 502);
    } finally {
      clearTimeout(timeout);
    }
  }
}