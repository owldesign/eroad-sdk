/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

import type { Driver } from './Driver';

export type DriverResponse = {
    /**
     * The number of results retrieved.
     */
    count?: number;
    /**
     * The index of the first entry to retrieve.
     */
    offset?: number;
    /**
     * The total number of drivers retrieved by the query.
     */
    total?: number;
    drivers?: Array<Driver>;
};

