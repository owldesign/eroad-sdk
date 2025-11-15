/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ErrorModel } from '../models/ErrorModel';
import type { TerminalResponse } from '../models/TerminalResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class TerminalService {

    /**
     * Return all terminals object
     * @returns TerminalResponse The terminal object
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    public static getTerminals(): CancelablePromise<TerminalResponse | ErrorModel> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/terminals',
        });
    }

}
