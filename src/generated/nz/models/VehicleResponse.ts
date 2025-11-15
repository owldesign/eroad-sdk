/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

import type { Vehicle } from './Vehicle';

export type VehicleResponse = {
    /**
     * The number of results retrieved.
     */
    count: number;
    /**
     * The index of the first entry to retrieve.
     */
    offset: number;
    /**
     * The total number of vehicles retrieved by the query.
     */
    total: number;
    vehicles?: Array<Vehicle>;
};

