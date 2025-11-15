/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

export type SubmitShippingDocumentNumberRequest = {
    /**
     * Driver GID or alias
     */
    driverId: string;
    /**
     * Shipping document number. Must be 40 characters or less, and must not contain '&' character
     */
    shippingDocumentNumber: string;
    /**
     * Timestamp for start time. In UTC.
     */
    startTime?: string;
    annotation?: string;
};

