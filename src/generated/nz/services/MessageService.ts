/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Message } from '../models/Message';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class MessageService {

    /**
     * Sends the message to the specified address. Message sending is asynchronous and the client can look up the message using the id to check the status.
     * @returns Message Retrieves the new message along with generated unique identifier.
     * @throws ApiError
     */
    public static sendMessages({
        body,
    }: {
        /**
         * The message to send.
         */
        body: Message,
    }): CancelablePromise<Message> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/messages',
            body: body,
            errors: {
                400: `Message contains invalid characters.`,
                404: `Recipient was not found.`,
                429: `Too many requests. Rate limits may apply.`,
                500: `Internal error has occurred.`,
            },
        });
    }

    /**
     * Get message by unique identifier. This is useful to retrieve specific messages to check the status.
     * @returns Message Message associated with given unique identifier.
     * @throws ApiError
     */
    public static getMessageById({
        id,
    }: {
        /**
         * Message unique identifier.
         */
        id: string,
    }): CancelablePromise<Message> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/messages/{id}',
            path: {
                'id': id,
            },
            errors: {
                404: `Message not found.`,
                429: `Too many requests. Rate limits may apply.`,
                500: `Internal error has occurred.`,
            },
        });
    }

}
