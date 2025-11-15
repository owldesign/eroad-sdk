/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

export type RadialGeofence = {
    /**
     * The name of the Geofence.
     */
    name: string;
    /**
     * The latitude of the centre of the Geofence. Defaults to 0.0 for empty input.
     */
    latitude: number;
    /**
     * The longitude of the centre of the Geofence. Defaults to 0.0 for empty input.
     */
    longitude: number;
    /**
     * The radius in meters of the Geofence.
     */
    size: number;
    /**
     * Type of the geofence. Acceptable values are: DEPOT, CUSTOMER, SUPPLIER. Defaults to CUSTOMER.
     */
    types?: Array<string>;
};

