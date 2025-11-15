/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

export type GeofenceEvent = {
    /**
     * Vehicle unique identifier.
     */
    vehicleId?: string;
    /**
     * Geofence unique identifier.
     */
    geofenceId?: string;
    /**
     * Time when entry/exit event has actually occurred.
     */
    entryTime?: string;
    /**
     * Time when entry/exit event has actually occurred.
     */
    exitTime?: string;
    /**
     * Odometer reading when entry event has actually occurred.
     */
    entryOdometer?: number;
    /**
     * Odometer reading when exit event has actually occurred.
     */
    exitOdometer?: number;
    /**
     * Geofence event type.
     */
    eventType?: 'ENTRY' | 'EXIT';
};

