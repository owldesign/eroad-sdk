/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

import type { GeofenceEvent } from './GeofenceEvent';

export type GeofenceEventTransaction = {
    /**
     * Unique identifier for the Geofence event transaction.
     */
    readonly id?: string;
    /**
     * Time of the operation. All timestamps are in UTC.
     */
    timestamp?: string;
    geofenceEvent?: GeofenceEvent;
};

