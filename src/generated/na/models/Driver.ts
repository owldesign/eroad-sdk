/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

import type { DriverLicence } from './DriverLicence';
import type { Group } from './Group';

export type Driver = {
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
     * The group driver should belong to. It should be an existing group.
     */
    groups: Array<Group>;
    /**
     * The driver's licenses. First one becomes primary if not specified explicitly.
     */
    licenses: Array<DriverLicence>;
    active?: boolean;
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
};

