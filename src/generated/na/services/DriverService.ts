/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Driver } from '../models/Driver';
import type { DriverPart } from '../models/DriverPart';
import type { DriverResponse } from '../models/DriverResponse';
import type { DutyStatusResponse } from '../models/DutyStatusResponse';
import type { ErrorModel } from '../models/ErrorModel';
import type { GroupData } from '../models/GroupData';
import type { PushDriverDutyStatusRequest } from '../models/PushDriverDutyStatusRequest';
import type { SetDriverDutyStatusesBatchResponse } from '../models/SetDriverDutyStatusesBatchResponse';
import type { SetDutyStatusResponse } from '../models/SetDutyStatusResponse';
import type { UpdateDriverInput } from '../models/UpdateDriverInput';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class DriverService {

    /**
     * Allows you to retrieve the full list of drivers or search for a driver
     * @returns DriverResponse List of drivers
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    public static getDrivers({
        searchString,
        limit = 20,
        offset,
        driverExternalId,
    }: {
        /**
         * Allows you to Search a driver by First Name or Last Name or Alias
         */
        searchString?: string,
        /**
         * Number of results to retrieve
         */
        limit?: number,
        /**
         * The index of the first entry to retrieve.
         */
        offset?: number,
        /**
         * Allows you to get a driver by driverExternalId.
         */
        driverExternalId?: string,
    }): CancelablePromise<DriverResponse | ErrorModel> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/drivers',
            query: {
                'searchString': searchString,
                'limit': limit,
                'offset': offset,
                'driverExternalId': driverExternalId,
            },
        });
    }

    /**
     * Use this endpoint to create drivers. A driver should have at least one fleet and one license. The first name, last name, alias, license number, jurisdiction and the license expiration date are mandatory fields.
     * @returns ErrorModel Error occurred
     * @returns Driver Driver created successfully
     * @throws ApiError
     */
    public static addDriver({
        body,
    }: {
        /**
         * The Driver object to be created
         */
        body: Driver,
    }): CancelablePromise<ErrorModel | Driver> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/drivers',
            body: body,
            errors: {
                400: `01: First name, last name, alias fields are required.
                02: Driver should be in at least one fleet and have at least one license.
                03: Licence type, number, expiration and jurisdiction must be provided - alphanumeric values accepted. 04: License number is not unique.
                05: Driver alias is not unique.
                06: The license expiration is a mandatory field - format accepted YYYY-MM-DD.`,
                404: `04: Existing group must be provided. Please include the group id and name. This can be retrieved by calling the get fleets endpoint. `,
            },
        });
    }

    /**
     * Allows you to update a driver
     * Should not use this api to deactivate/reactivate a Driver. Please use DELETE method to deactivate and PATCH /drivers/{id}/reactivation to reactivate a driver
     * @returns ErrorModel Error occurred
     * @returns Driver Driver updated successfully
     * @throws ApiError
     */
    public static updateDriver({
        body,
    }: {
        /**
         * The Driver object to update
         */
        body: UpdateDriverInput,
    }): CancelablePromise<ErrorModel | Driver> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/drivers',
            body: body,
            errors: {
                400: `01: First name, last name, alias fields are required.
                02: Driver should be in at least one fleet and have at least one license.
                03: Licence type, number, expiration and jurisdiction must be provided - alphanumeric values accepted. 04: License number is not unique.
                05: Driver alias is not unique.
                06: The license expiration is a mandatory field - format accepted YYYY-MM-DD.`,
                404: `04: Existing group must be provided. Please include the group id and name. This can be retrieved by calling the get fleets endpoint. `,
                500: `500: Internal error`,
            },
        });
    }

    /**
     * UseBy default this method return active driver only. If you want to receive an inactive driver, use queryParam: active=false
     * @returns Driver The driver object
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    public static getDriverById({
        id,
        active = true,
    }: {
        /**
         * The identifier of the driver to get
         */
        id: string,
        /**
         * Return active driver if active=true, otherwise return inactive driver (if any). By default active=true
         */
        active?: boolean,
    }): CancelablePromise<Driver | ErrorModel> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/drivers/{id}',
            path: {
                'id': id,
            },
            query: {
                'active': active,
            },
            errors: {
                404: `01: Driver not found`,
            },
        });
    }

    /**
     * Use this endpoint to remove a driver (deactivate a driver)
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    public static deleteDriver({
        id,
    }: {
        /**
         * The identifier of the driver to remove
         */
        id: string,
    }): CancelablePromise<ErrorModel> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/drivers/{id}',
            path: {
                'id': id,
            },
            errors: {
                400: `Validation error`,
                404: `01: Driver not found.`,
            },
        });
    }

    /**
     * Allow to partial update a driver. This method does not support to set a property as null.
     * @returns Driver Driver update successfully
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    public static updateDriverPart({
        id,
        body,
    }: {
        /**
         * The identifier of the driver to partial update
         */
        id: string,
        /**
         * The DriverPart object
         */
        body: DriverPart,
    }): CancelablePromise<Driver | ErrorModel> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/drivers/{id}',
            path: {
                'id': id,
            },
            body: body,
            errors: {
                400: `01: First name, last name, alias fields are required.
                02: Driver should be in at least one fleet and have at least one license.
                03: Licence type, number, expiration and jurisdiction must be provided - alphanumeric values accepted. 04: License number is not unique.
                05: Driver alias is not unique.
                06: The license expiration is a mandatory field - format accepted YYYY-MM-DD.`,
            },
        });
    }

    /**
     * Allow to reactivate an inactive driver. Do nothing in case the given driver is active
     * @returns Driver Driver successfully reactive
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    public static reactivateDriver({
        id,
    }: {
        /**
         * The identifier of the driver to reactivate
         */
        id: string,
    }): CancelablePromise<Driver | ErrorModel> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/drivers/{id}/reactivation',
            path: {
                'id': id,
            },
            errors: {
                400: `Validation error`,
                404: `01: Driver not found.`,
            },
        });
    }

    /**
     * Retrieves the duty status events for all drivers in an organisation for a given date. If timezone is not provided, then UTC standard time will be used.
     * @returns DutyStatusResponse Driver duty statuses
     * @throws ApiError
     */
    public static getDriverDutyStatus({
        date,
        timezone,
    }: {
        /**
         * Date for which data will be retrieved. Date must be in ISO 8601 format.
         */
        date: string,
        /**
         * Timezone for the date provided. i.e. America/Los_Angeles or Pacific/Auckland. (Default: Etc/UTC)
         */
        timezone?: string,
    }): CancelablePromise<DutyStatusResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/drivers/dutyStatus',
            query: {
                'date': date,
                'timezone': timezone,
            },
            errors: {
                400: `Timezone error`,
            },
        });
    }

    /**
     * Persist driver's duty status
     * @returns SetDutyStatusResponse Success
     * @throws ApiError
     */
    public static pushDriverDutyStatus({
        driverId,
        dutyStatus,
        location,
        note,
        dateTime,
    }: {
        /**
         * Driver UUID or Alias
         */
        driverId: string,
        /**
         * Event duty status
         */
        dutyStatus: 'ON' | 'OFF',
        /**
         * Event location
         */
        location: string,
        /**
         * Annotation
         */
        note: string,
        /**
         * Timestamp of the duty status change in UTC using ISO8601 format. Example: '2018-07-01T10:00:00'
         */
        dateTime?: string,
    }): CancelablePromise<SetDutyStatusResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/drivers/dutyStatus/{driverId}',
            path: {
                'driverId': driverId,
            },
            query: {
                'dutyStatus': dutyStatus,
                'location': location,
                'note': note,
                'dateTime': dateTime,
            },
            errors: {
                400: `Invalid request`,
                500: `Unexpected error. Error code:<ul> <li><b>99</b>: Unexpected error</li> </ul>`,
            },
        });
    }

    /**
     * Persist a batch of driver's duty statuses (limited to 100). Returns a list of events, with a status indicating whether the push was successful for each
     * @returns SetDriverDutyStatusesBatchResponse Driver duty statuses
     * @throws ApiError
     */
    public static pushDriverDutyStatusBatch({
        pushDriverDutyStatusRequest,
    }: {
        /**
         * The request object for pushing a list of driver duty status.
         */
        pushDriverDutyStatusRequest: Array<PushDriverDutyStatusRequest>,
    }): CancelablePromise<SetDriverDutyStatusesBatchResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/drivers/dutyStatus/batch',
            body: pushDriverDutyStatusRequest,
            errors: {
                400: `Invalid request`,
                500: `Unexpected error. Error code:<ul> <li><b>99</b>: Unexpected error</li> </ul>`,
            },
        });
    }

    /**
     * Use this endpoint to remove a driver from groups
     * @returns Driver Driver removed successfully from fleets
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    public static removeDriverFromGroups({
        driverId,
        groupData,
    }: {
        /**
         * Driver UUID
         */
        driverId: string,
        /**
         * List of group gids
         */
        groupData: GroupData,
    }): CancelablePromise<Driver | ErrorModel> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/drivers/groups/{driverId}',
            path: {
                'driverId': driverId,
            },
            body: groupData,
            errors: {
                400: `Validation error`,
                404: `Driver or fleet not found.`,
            },
        });
    }

}
