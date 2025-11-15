/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

import type { ErrorModel } from './ErrorModel';
import type { SetDriverDutyStatusEventResult } from './SetDriverDutyStatusEventResult';

/**
 * Captures the result for a batch of pushed events
 */
export type SetDriverDutyStatusesBatchResponse = {
    /**
     * Identifier for the batch
     */
    batchId?: number;
    /**
     * List of errors associated with the overall batch
     */
    batchErrors?: Array<ErrorModel>;
    /**
     * List of results for events
     */
    events?: Array<SetDriverDutyStatusEventResult>;
};

