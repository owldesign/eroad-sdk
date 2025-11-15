/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

export type PushDriverDutyStatusRequest = {
    /**
     * Driver GID or alias
     */
    driverId: string;
    /**
     * Event duty status
     */
    dutyStatus: 'ON' | 'OFF';
    /**
     * Event location
     */
    location: string;
    /**
     * Annotation
     */
    note: string;
    /**
     * Timestamp of the duty status change in UTC using ISO8601 format. Example: '2018-07-01T10:00:00'
     */
    dateTime?: string;
};

