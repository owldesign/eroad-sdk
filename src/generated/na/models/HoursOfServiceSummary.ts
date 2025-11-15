/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

/**
 * Hours of service for the driver
 */
export type HoursOfServiceSummary = {
    /**
     * Driver unique identifier
     */
    driverId?: string;
    /**
     * The Log date that the HOS data record is for
     */
    dateOfService?: string;
    /**
     * Driver’s On Duty Driving time Logged for the day
     */
    onDutyDriving?: number;
    /**
     * Driver’s On Duty NOT driving time Logged for the day
     */
    onDutyNotDriving?: number;
    /**
     * The date/time of the last log retrieval from the HOS application on the unit; format =GMT
     */
    dateTime?: string;
    /**
     * Total Off Duty time logged for the Log date being presented
     */
    offDutyTime?: number;
    /**
     * Total time logged in Sleeper Berth for the Log date being presented
     */
    sleeperTime?: number;
    /**
     * Distance driven for the Log date being presented.
     */
    distanceDriven?: number;
    /**
     * Last cycle reset
     */
    last34hReset?: string;
};

