/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

import type { Geofence } from './Geofence';

export type GeofenceResponse = {
    /**
     * The number of results retrieved.
     */
    count: number;
    /**
     * The index of the first entry to retrieve.
     */
    offset: number;
    /**
     * The total number of geofences retrieved by the query.
     */
    total: number;
    geofences?: Array<Geofence>;
};

