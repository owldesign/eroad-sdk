/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

import type { DutyStatus } from './DutyStatus';

export type DutyStatusResponse = {
    /**
     * The number of results retrieved.
     */
    count: number;
    /**
     * List of duty status changes
     */
    statuses?: Array<DutyStatus>;
};

