/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

import type { MessageAddress } from './MessageAddress';

export type Message = {
    /**
     * Unique identifier of the message.
     */
    readonly id?: string;
    recipient?: MessageAddress;
    sender?: MessageAddress;
    /**
     * Body of the message.
     */
    body?: string;
    /**
     * Message status.
     */
    status?: 'SENT' | 'CREATED' | 'READ' | 'RECEIVED';
    /**
     * Time when the message has actually been sent.
     */
    timestamp?: number;
};

