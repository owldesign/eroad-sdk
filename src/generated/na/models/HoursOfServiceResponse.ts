/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

import type { HoursOfService } from './HoursOfService';

export type HoursOfServiceResponse = {
    /**
     * The number of results.
     */
    count: number;
    /**
     * The index of the first entry to retrieve.
     */
    offset: number;
    /**
     * The total number of HOS entries retrieved by the query.
     */
    total: number;
    hosEntries?: Array<HoursOfService>;
};

