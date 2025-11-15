/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ErrorModel } from '../models/ErrorModel';
import type { Vehicle } from '../models/Vehicle';
import type { VehicleCurrentStateSearchResult } from '../models/VehicleCurrentStateSearchResult';
import type { VehicleResponse } from '../models/VehicleResponse';
import type { VehicleUpdate } from '../models/VehicleUpdate';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class VehicleService {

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

    /**
     * Allows you to retrieve the list of vehicles for given criteria. The full list is retrieved if criteria is not provided.
     * @returns VehicleResponse List of vehicles
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    public static findVehicles({
        vin,
        name,
        registrationPlate,
        assetCode,
        limit = 20,
        offset,
        includeActiveHubo = false,
    }: {
        /**
         * VIN of the vehicle to search by
         */
        vin?: string,
        /**
         * Name of the vehicle to search by
         */
        name?: string,
        /**
         * Registration Plate of the vehicle to search by
         */
        registrationPlate?: string,
        /**
         * Asset Code of the vehicle to search by
         */
        assetCode?: string,
        /**
         * Number of results to retrieve
         */
        limit?: number,
        /**
         * The index of the first entry to retrieve.
         */
        offset?: number,
        /**
         * Whether or not to include active hubo serial number into response. In case turned on, will not return machines without active ehubo.
         */
        includeActiveHubo?: boolean,
    }): CancelablePromise<VehicleResponse | ErrorModel> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/vehicles',
            query: {
                'vin': vin,
                'name': name,
                'registrationPlate': registrationPlate,
                'assetCode': assetCode,
                'limit': limit,
                'offset': offset,
                'includeActiveHubo': includeActiveHubo,
            },
        });
    }

    /**
     * Allows you to create a vehicle. There are a few mandatory fields such as the name, registration plate, make, axles and fleet name. The Manufacture Year must be in the format: YYYY.
     * @returns ErrorModel Error occurred
     * @returns Vehicle Vehicle created successfully
     * @throws ApiError
     */
    public static addVehicle({
        body,
    }: {
        /**
         * The vehicle object to be created
         */
        body: Vehicle,
    }): CancelablePromise<ErrorModel | Vehicle> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/vehicles',
            body: body,
            errors: {
                400: `Validation errors. Error code:
                 * 0: Generic Error
                 * 1: Invalid vehicleType. Allowed values are VEHICLE, TRAILER or ASSET
                 * 2: Missing mandatory field name, registrationPlate, make or axles for VEHICLE or TRAILER
                 * 3: Invalid field name or assetType for ASSET
                 * 4 Display name or Registration Plate already exists
                 * 5 Missing or invalid Fleets`,
            },
        });
    }

    /**
     * Allows you to update a Vehicle
     * @returns Vehicle Vehicle updated successfully
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    public static updateVehicle({
        body,
    }: {
        /**
         * The vehicle to update
         */
        body: VehicleUpdate,
    }): CancelablePromise<Vehicle | ErrorModel> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/vehicles',
            body: body,
            errors: {
                400: `Validation errors. Error code:
                 * 0: Generic Error
                 * 1: Missing mandatory field id
                 * 2: Registration Plate already exists
                 * 3: ASSET cannot change its vehicle type
                 * 4: No vehicle found to update`,
                404: `Vehicle not found`,
            },
        });
    }

    /**
     * Allows you to retrieve a vehicle by identifier
     * @returns Vehicle Vehicle updated successfully
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    public static getVehicleById({
        id,
        includeActiveHubo = false,
    }: {
        /**
         * The identifier of the vehicle to get
         */
        id: string,
        /**
         * Whether or not to include active hubo serial number into response. In case turned on, will not return machines without active hubo.
         */
        includeActiveHubo?: boolean,
    }): CancelablePromise<Vehicle | ErrorModel> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/vehicles/{id}',
            path: {
                'id': id,
            },
            query: {
                'includeActiveHubo': includeActiveHubo,
            },
            errors: {
                404: `Vehicle not found`,
            },
        });
    }

    /**
     * Allows you to remove a vehicle
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    public static removeVehicle({
        id,
    }: {
        /**
         * The identifier of the vehicle to remove
         */
        id: string,
    }): CancelablePromise<ErrorModel> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/vehicles/{id}',
            path: {
                'id': id,
            },
            errors: {
                400: `Vehicle cannot be removed. Validation errors. Error code:
                 * 0: Generic Error
                 * 1: Ebox must be in life-cycle state RETIRED, DECOMMISSIONED or SLEEPING`,
                404: `Vehicle not found`,
            },
        });
    }

    /**
     * Allows you to retrieve the vehicle current state. This endpoint retrieves the location, speed, distance readings, engine hours and enabled inputs.
     * List of vehicle states, that satisfy provided criteria
     * @returns VehicleCurrentStateSearchResult List of vehicle states, that satisfy provided criteria
     * @throws ApiError
     */
    public static findCurrentState({
        searchString,
        id,
        fleetId,
        orderBy = 'PLATE',
        desc = false,
        firstResult,
        maxResult = 200,
        distanceUnit = 'KM',
    }: {
        /**
         * Fuzzy search on plate or display name
         */
        searchString?: string,
        /**
         * The unique id of vehicle
         */
        id?: string,
        /**
         * The unique id of fleet. Only vehicles which are part of this fleet will be retrieved.
         */
        fleetId?: string,
        /**
         * Field to sort by. Could be: DISPLAY_NAME, PLATE or UNIT_SERIAL_NUMBER. Default is DISPLAY_NAME.
         */
        orderBy?: string,
        /**
         * Descending order of entries
         */
        desc?: boolean,
        /**
         * Used to provide paging of result set
         */
        firstResult?: number,
        /**
         * Limit of entries to retrieve
         */
        maxResult?: number,
        /**
         * Unit used for distance measurements, either 'KM' or 'MI'
         */
        distanceUnit?: 'KM' | 'MI',
    }): CancelablePromise<VehicleCurrentStateSearchResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/vehicleCurrentState',
            query: {
                'searchString': searchString,
                'id': id,
                'fleetId': fleetId,
                'orderBy': orderBy,
                'desc': desc,
                'firstResult': firstResult,
                'maxResult': maxResult,
                'distanceUnit': distanceUnit,
            },
        });
    }

}
