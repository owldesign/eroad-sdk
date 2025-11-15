/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

export type UpdateDriverInput = {
    /**
     * The unique id of the driver
     */
    id?: string;
    /**
     * The first name of the driver
     */
    firstName: string;
    /**
     * The last name of the driver
     */
    lastName: string;
    /**
     * The organisation wide unique alias of the driver. Defaults to `[First character of the 'First name'].['Last name']`
     */
    alias?: string;
    /**
     * The driver's email
     */
    email?: string;
    /**
     * The driver's mobile phone number
     */
    mobileNumber?: string;
    /**
     * The driver's PIN code
     */
    pin?: string;
    /**
     * The driver's hours of service
     */
    hoursOfService?: string;
    /**
     * The driver's Terminal name
     */
    terminal?: string;
    /**
     * The driver's external identifier
     */
    driverExternalId?: string;
    /**
     * The unique gids of the groups the driver should belong to. The groups should already exist.
     */
    groupIds?: Array<string>;
};

