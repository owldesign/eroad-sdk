/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

export type Geofence = {
    /**
     * Unique identifier of the Geofence.
     */
    readonly id?: string;
    /**
     * The name of the Geofence.
     */
    name: string;
    /**
     * Type of the geofence. Acceptable values are: DEPOT, CUSTOMER, SUPPLIER. Defaults to CUSTOMER.
     */
    types?: Array<string>;
    /**
     * The Geofence shape is defined as in the Well-Known Text(WKT) format. SRID:4326 spatial referencing system is used.
     */
    shape: string;
};

