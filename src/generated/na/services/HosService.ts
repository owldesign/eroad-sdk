/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { HoursOfServiceResponse } from '../models/HoursOfServiceResponse';
import type { HoursOfServiceSummaryResponse } from '../models/HoursOfServiceSummaryResponse';
import type { HoursOfServiceViolationResponse } from '../models/HoursOfServiceViolationResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class HosService {

    /**
     * Retrieves the hours of service violations made by all drivers in the organisation for a given date. If timezone is not provided, then UTC standard time will be used.
     * @returns HoursOfServiceViolationResponse Hours of service violations
     * @throws ApiError
     */
    public static getHosViolationsByDate({
        date,
        timezone,
    }: {
        /**
         * Date for which data will be retrieved. Date must be in ISO 8601 format.
         */
        date: string,
        /**
         * Time zone for which data will be retrieved (with support for IANA TZDB zone IDs). Default: +0000 (UTC). Examples: +1300 (UTC+13), -1000 (UTC-10), America/Los_Angeles
         */
        timezone?: string,
    }): CancelablePromise<HoursOfServiceViolationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/hos/violations',
            query: {
                'date': date,
                'timezone': timezone,
            },
            errors: {
                400: `Invalid request`,
                429: `Too many requests. Rate limits may apply.`,
            },
        });
    }

    /**
     * Retrieves the hours of service summary for a driver. If the start and end date are not provided then the summary for the last 10 days till the current one will be retrieved. Maximum of 8 day data can be queried per call.
     * @returns HoursOfServiceSummaryResponse The hours of service
     * @throws ApiError
     */
    public static getHosByDriverId({
        id,
        start,
        end,
    }: {
        /**
         * The identifier of the driver to get
         */
        id: string,
        /**
         * The start date in UTC for which the HOS data is to be retrieved. If no value provided then defaults to '`TODAY` - 10 days'.
         */
        start?: string,
        /**
         * The end date in UTC for which the HOS data is to be retrieved. If no value provided then defaults to '`TODAY`'.
         */
        end?: string,
    }): CancelablePromise<HoursOfServiceSummaryResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/hos/drivers/{id}/hoursOfServiceSummary',
            path: {
                'id': id,
            },
            query: {
                'start': start,
                'end': end,
            },
            errors: {
                404: `Driver not found`,
                429: `Too many requests. Rate limits may apply.`,
                500: `Error occurred`,
            },
        });
    }

    /**
     * Retrieves the hours of service for all drivers for the current date sorted by driver name.
     * @returns HoursOfServiceResponse List of HOS entries.
     * @throws ApiError
     */
    public static getHosDriversHoursOfService({
        id,
        limit = 200,
        offset,
    }: {
        /**
         * Unique identifier of the driver.
         */
        id?: string,
        /**
         * Number of results to retrieve. Default is 200
         */
        limit?: number,
        /**
         * The index of the first entry to retrieve. Default is 0.
         */
        offset?: number,
    }): CancelablePromise<HoursOfServiceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/hos/drivers/hoursOfService',
            query: {
                'id': id,
                'limit': limit,
                'offset': offset,
            },
            errors: {
                429: `Too many requests. Rate limits may apply.`,
                500: `Internal error has occurred.`,
            },
        });
    }

}
