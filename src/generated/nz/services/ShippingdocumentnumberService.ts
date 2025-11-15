/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SubmitShippingDocumentNumberRequest } from '../models/SubmitShippingDocumentNumberRequest';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class ShippingdocumentnumberService {

    /**
     * Submit a Bill of Lading (Shipping Document Number)
     * @returns any Shipping Document Number has been successfully submitted.
     * @throws ApiError
     */
    public static submitShippingDocumentNumber({
        body,
    }: {
        /**
         * The request object for a Shipping Document Number.
         */
        body: SubmitShippingDocumentNumberRequest,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/shippingDocumentNumber',
            body: body,
            errors: {
                400: `Validation errors.`,
                429: `Too many requests. Rate limits may apply.`,
                500: `Internal error has occurred.`,
            },
        });
    }

}
