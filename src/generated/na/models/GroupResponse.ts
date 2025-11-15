/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

import type { Group } from './Group';

export type GroupResponse = {
    /**
     * The number of results retrieved.
     */
    count: number;
    /**
     * The index of the first entry to retrieve.
     */
    offset: number;
    /**
     * The total number of groups retrieved by the query.
     */
    total: number;
    groups?: Array<Group>;
};

