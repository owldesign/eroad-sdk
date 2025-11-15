/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Geofence } from '../models/Geofence';
import type { GeofenceEventTransactionResponse } from '../models/GeofenceEventTransactionResponse';
import type { GeofenceResponse } from '../models/GeofenceResponse';
import type { RadialGeofence } from '../models/RadialGeofence';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class GeofenceService {

    /**
     * Create a new polygon Geofence. Geofences can be created to mark the boundaries of work sites or customer sites. The Geofence shape is defined as in the Well-Known Text(WKT) format. The WKT string passed is restricted to a PLOYGON type. SRID:4326 spatial referencing system needs to be used.
     *
     * The lat/long points are in order the polygon is to be drawn and the last point matches the first one to complete the polygon. An example WKT input which creates a POLYGON with the edges as lat/long:
     *
     * POLYGON((-119.75372314453125 37.998732918380334,-119.4049072265625 37.998732918380334,-119.4049072265625 37.68205422759398,-119.75372314453125 37.68205422759398,-119.75372314453125 37.998732918380334))
     * @returns Geofence Geofence has been successfully created. Retrieves the new Geofence along with generated unique identifier.
     * @throws ApiError
     */
    public static createGeofence({
        body,
    }: {
        /**
         * The Geofence to create.
         */
        body: Geofence,
    }): CancelablePromise<Geofence> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/geofences',
            body: body,
            errors: {
                400: `Validation errors. Error code:
                 * 0: Generic Error
                 * 1: Invalid geofence name
                 * 2: Invalid geofence shape
                 * 3: Invalid geofence types
                 * 4: Missing required parameters`,
                429: `Too many requests. Rate limits may apply.`,
                500: `Internal error has occurred.`,
            },
        });
    }

    /**
     * Allows you to retrieve the list of Geofences that satisfy the criteria. If lat/long is provided, it will retrieve all Geofences which fall within the co-ordinates. It will also retrieve all Geofences for the organisation if no criteria is specified.
     * @returns GeofenceResponse List of Geofences that satisfy the criteria.
     * @throws ApiError
     */
    public static getGeofences({
        latitude,
        longitude,
        limit = 20,
        offset,
    }: {
        /**
         * Latitude of the associated Geofence. Should be passed only along with longitude.
         */
        latitude?: number,
        /**
         * Longitude of the associated Geofence Should be passed only along with latitude.
         */
        longitude?: number,
        /**
         * Number of results to retrieve. Default is 20.
         */
        limit?: number,
        /**
         * The index of the first entry to retrieve. Default is 0.
         */
        offset?: number,
    }): CancelablePromise<GeofenceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/geofences',
            query: {
                'latitude': latitude,
                'longitude': longitude,
                'limit': limit,
                'offset': offset,
            },
            errors: {
                400: `Incorrect criteria`,
                429: `Too many requests. Rate limits may apply.`,
                500: `Internal error has occurred.`,
            },
        });
    }

    /**
     * A utility endpoint to create a new Geofence with center point at 'latitude','longitude' of size 'size' in meters. This endpoint simplifies Geofence creation for clients which do not need complex shapes. An octagon shaped Geofence will be created in the system. This will retrieve the Geofence that is created.
     * @returns Geofence Geofence has been successfully created. Retrieves the new Geofence along with generated unique identifier.
     * @throws ApiError
     */
    public static createRadialGeofence({
        body,
    }: {
        /**
         * The Geofence to create.
         */
        body: RadialGeofence,
    }): CancelablePromise<Geofence> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/geofences/radial',
            body: body,
            errors: {
                400: `Validation errors. Error code:
                 * 0: Generic Error
                 * 1: Invalid geofence name
                 * 2: Invalid latitude, longitude or size
                 * 3: Invalid geofence types
                 * 4: Missing required parameters`,
                429: `Too many requests. Rate limits may apply.`,
                500: `Internal error has occurred.`,
            },
        });
    }

    /**
     * Allows you to retrieve the Geofence for the given id. This is useful to retrieve specific Geofences if the id is known.
     * @returns Geofence The Geofence object.
     * @throws ApiError
     */
    public static getGeofenceById({
        id,
    }: {
        /**
         * Geofence unique identifier
         */
        id: string,
    }): CancelablePromise<Geofence> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/geofences/{id}',
            path: {
                'id': id,
            },
            errors: {
                404: `Geofence was not found.`,
                429: `Too many requests. Rate limits may apply.`,
                500: `Internal error has occurred.`,
            },
        });
    }

    /**
     * Allows you to update a polygon Geofence.
     * @returns Geofence Geofence has been successfully updated. Retrieves the updated Geofence.
     * @throws ApiError
     */
    public static updateGeofence({
        id,
        body,
    }: {
        /**
         * Geofence unique identifier
         */
        id: string,
        /**
         * The Geofence to update.
         */
        body: Geofence,
    }): CancelablePromise<Geofence> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/geofences/{id}',
            path: {
                'id': id,
            },
            body: body,
            errors: {
                400: `Validation errors. Error code:
                 * 0: Generic Error
                 * 1: Invalid geofence name
                 * 2: Invalid geofence shape
                 * 3: Invalid geofence types
                 * 4: Missing required parameters`,
                404: `Geofence was not found.`,
                429: `Too many requests. Rate limits may apply.`,
                500: `Internal error has occurred.`,
            },
        });
    }

    /**
     * Allows you to delete a Geofence.
     * @returns void
     * @throws ApiError
     */
    public static deleteGeofence({
        id,
    }: {
        /**
         * Geofence unique identifier
         */
        id: string,
    }): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/geofences/{id}',
            path: {
                'id': id,
            },
            errors: {
                404: `Geofence was not found.`,
                429: `Too many requests. Rate limits may apply.`,
                500: `Internal error has occurred.`,
            },
        });
    }

    /**
     * Allows you to retrieve an append only transaction log of Messages within the organization. An entry will be added to the transaction log whenever a new message is submitted with a ‘CREATE’ operation, and then any subsequent changes will be published as an UPDATE operation ‘UPDATE’. Typically status changes will be published as 'UPDATE' operations.
     *
     * This is an append only stream of changes the Message went through. Typically, these are useful for monitoring a particular resource for changes from an external system. For example, you might be interested in monitoring messages for your organisation or just the for a particular vehicle and could use this stream for that purpose. This stream contains data for only the last '7 days'. The 'startAfterId' is used as a cursor into the stream, to resume where you left off, simply provide the last transaction id that was processed and only data after that cursor will be returned. If you reach the tip of the stream, you can wait for a period of time, then re-submit the same ‘startAfterId’ to see if any new events have arrived. It is recommended that you wait for at least 1 second between API calls to the stream (a rate limit may apply). If no startAfterId is provided the stream starts returning data from the begining of the 7 day period.
     * @returns GeofenceEventTransactionResponse Retrieves the list of Geofence entry/exit events
     * @throws ApiError
     */
    public static getGeofenceEventStream({
        vehicleId,
        startAfterId,
        geofenceId,
        limit = 1000,
    }: {
        /**
         * The Unique Identifier of the vehicle. This can be extracted by calling the Vehicle API
         */
        vehicleId: string,
        /**
         * Record to start immediately after. If not specified, will start from the beginning.
         */
        startAfterId?: string,
        /**
         * Filter by geofence ID. If not specified, all geofences will be included.
         */
        geofenceId?: string,
        /**
         * Number of results to retrieve. Default is 1000.
         */
        limit?: number,
    }): CancelablePromise<GeofenceEventTransactionResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/geofences/events/stream',
            query: {
                'startAfterId': startAfterId,
                'geofenceId': geofenceId,
                'vehicleId': vehicleId,
                'limit': limit,
            },
            errors: {
                400: `Validation error.`,
                429: `Too many requests. Rate limits may apply.`,
                500: `Internal error has occurred.`,
            },
        });
    }

}
