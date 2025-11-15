/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

export type MessageAddress = {
    /**
     * Sender/recipient unique identifier. Required for recipient and ignored for sender.
     */
    id: string;
    /**
     * Type of the entity.
     */
    addressType: 'VEHICLE' | 'API';
    /**
     * Sender/recipient alias. For recipient: it should be either empty or match display name of the vehicle. For sender: this field is required.
     */
    alias?: string;
};

