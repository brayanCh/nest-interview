import { Injectable, Inject, Logger, HttpException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { AxiosError } from 'axios';
import {
  GeoProcessRequestDto,
  GeoProcessResponseDto,
} from './dto/geo-objects';
import * as crypto from 'crypto';

@Injectable()
export class RequestReceiverService {
  private readonly logger = new Logger(RequestReceiverService.name);
  private readonly pythonServiceUrl: string;
  private cache: Map<string, GeoProcessResponseDto>

  constructor(
    private readonly httpService: HttpService,
  ) {
    this.pythonServiceUrl = 'http://localhost:8000';
    this.cache = new Map<string, GeoProcessResponseDto>()
  }

  // Generate a cache key based on the sorted coordinates
  private generateCacheKey(points: GeoProcessRequestDto): string {
    // Sort points to ensure consistent cache keys regardless of order
    const sortedPoints = [...points.points].sort((a, b) => {
      if (a.lat !== b.lat) return a.lat - b.lat;
      return a.lng - b.lng;
    });

    const dataString = JSON.stringify(sortedPoints);
    return `geo:${crypto.createHash('md5').update(dataString).digest('hex')}`;
  }

  // get the request object, see if it exists in the cache, if not do a request
  // to the python api service, save the response in the cache and then ssend it back
  // as the response for this endpoint
  async processCoordinates(
    requestDto: GeoProcessRequestDto,
  ): Promise<GeoProcessResponseDto> {
    const cacheKey = this.generateCacheKey(requestDto);

    // Check cache first
    const cachedResult = this.cache?.get(cacheKey)

    if (cachedResult) {
      this.logger.log(`Cache hit for key: ${cacheKey}`);
      return {
        ...cachedResult,
        cached: true,
      };
    }

    this.logger.log(`Cache miss for key: ${cacheKey}`);

    // Forward request to Python service
    try {
      const response = await firstValueFrom(
        this.httpService.post(
          `${this.pythonServiceUrl}/geo/process`,
          requestDto,
        ),
      );

      const result: GeoProcessResponseDto = {
        ...response.data,
        cached: false,
      };

      // Store in cache
      this.cache.set(cacheKey, result);
      this.logger.log(`Cached result for key: ${cacheKey}`);

      return result;
    } catch (error) {
      this.handlePythonServiceError(error);
    }
  }


  // handle errors from Python service
  private handlePythonServiceError(error: any): never {
    if (error instanceof AxiosError) {
      const status = error.response?.status || 500;
      const message =
        error.response?.data?.detail ||
        error.response?.data?.error ||
        'Error communicating with geo-processor service';

      this.logger.error(
        `Python service error: ${status} - ${JSON.stringify(error.response?.data)}`,
      );

      throw new HttpException(
        {
          statusCode: status,
          message: message,
          error: 'GeoProcessorError',
        },
        status,
      );
    }

    this.logger.error('Unexpected error', error);
    throw new HttpException(
      'Internal server error',
      500,
    );
  }
}
