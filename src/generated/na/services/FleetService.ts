/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ErrorModel } from '../models/ErrorModel';
import type { Fleet } from '../models/Fleet';
import type { FleetResponse } from '../models/FleetResponse';
import type { VehicleResponse } from '../models/VehicleResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class FleetService {

    /**
     * Allows you to retrieve the full list of fleets
     * @returns FleetResponse List of fleets
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    public static getFleets({
        limit = 20,
        offset,
    }: {
        /**
         * Number of results to retrieve
         */
        limit?: number,
        /**
         * The index of the first entry to retrieve.
         */
        offset?: number,
    }): CancelablePromise<FleetResponse | ErrorModel> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/fleets',
            query: {
                'limit': limit,
                'offset': offset,
            },
        });
    }

    /**
     * Allows you to create a fleet
     * @returns ErrorModel Error occurred
     * @returns Fleet Fleet created successfully
     * @throws ApiError
     */
    public static addFleet({
        body,
    }: {
        /**
         * The unique name for the fleet
         */
        body: Fleet,
    }): CancelablePromise<ErrorModel | Fleet> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/fleets',
            body: body,
            errors: {
                400: `Invalid fleet name`,
                409: `Duplicate fleet name`,
            },
        });
    }

    /**
     * Allows you to retrieve a fleet
     * @returns Fleet The fleet object
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    public static getFleetById({
        id,
    }: {
        /**
         * The identifier of the fleet to get
         */
        id: string,
    }): CancelablePromise<Fleet | ErrorModel> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/fleets/{id}',
            path: {
                'id': id,
            },
            errors: {
                404: `Fleet not found`,
            },
        });
    }

    /**
     * Allows you to update a fleet
     * @returns Fleet Fleet updated successfully
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    public static updateFleet({
        id,
        body,
    }: {
        /**
         * The identifier of the fleet to get
         */
        id: string,
        /**
         * The fleet to update
         */
        body: Fleet,
    }): CancelablePromise<Fleet | ErrorModel> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/fleets/{id}',
            path: {
                'id': id,
            },
            body: body,
            errors: {
                400: `Invalid fleet name`,
                404: `Fleet not found`,
                409: `Duplicate fleet name`,
            },
        });
    }

    /**
     * Allows you to remove a fleet
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    public static deleteFleet({
        id,
    }: {
        /**
         * The identifier of the fleet to remove
         */
        id: string,
    }): CancelablePromise<ErrorModel> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/fleets/{id}',
            path: {
                'id': id,
            },
            errors: {
                400: `Validation error`,
                404: `Fleet not found`,
                409: `One or more of the vehicles/drivers in this fleet exist only in this fleet - please add them to another fleet before deleting this one.`,
            },
        });
    }

    /**
     * Allows you to retrieve all the vehicles in a fleet
     * @returns VehicleResponse List of vehicles
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    public static findVehiclesByFleetId({
        id,
        limit = 20,
        offset,
    }: {
        /**
         * The identifier of the fleet
         */
        id: string,
        /**
         * Number of results to retrieve
         */
        limit?: number,
        /**
         * The index of the first entry to retrieve.
         */
        offset?: number,
    }): CancelablePromise<VehicleResponse | ErrorModel> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/fleets/{id}/vehicles',
            path: {
                'id': id,
            },
            query: {
                'limit': limit,
                'offset': offset,
            },
            errors: {
                404: `Fleet not found`,
            },
        });
    }

    /**
     * Allows you to add a vehicle to the fleet
     * @returns any Vehicle added successfully
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    public static addVehicleToFleet({
        fleetId,
        vehicleId,
    }: {
        /**
         * The identifier of the fleet
         */
        fleetId: string,
        /**
         * The identifier of the vehicle
         */
        vehicleId: string,
    }): CancelablePromise<any | ErrorModel> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/fleets/{fleetId}/vehicles/{vehicleId}',
            path: {
                'fleetId': fleetId,
                'vehicleId': vehicleId,
            },
            errors: {
                404: `Vehicle or fleet not found`,
            },
        });
    }

    /**
     * Allows you to remove a vehicle from the fleet without deleting the actual vehicle.
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    public static removeVehicleFromFleet({
        fleetId,
        vehicleId,
    }: {
        /**
         * The identifier of the fleet
         */
        fleetId: string,
        /**
         * The identifier of the vehicle
         */
        vehicleId: string,
    }): CancelablePromise<ErrorModel> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/fleets/{fleetId}/vehicles/{vehicleId}',
            path: {
                'fleetId': fleetId,
                'vehicleId': vehicleId,
            },
            errors: {
                400: `Validation error. Error code:
                 * 20: Vehicle cannot be removed from fleet because it has to be part of at least one fleet`,
                404: `Vehicle or fleet not found`,
            },
        });
    }

}
