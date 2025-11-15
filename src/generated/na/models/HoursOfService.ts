/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

/**
 * Hours of service for the driver
 */
export type HoursOfService = {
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
     * Total driving time remaining in the current duty day (in milliseconds)
     */
    driveTimeAvailable?: number;
    /**
     * Total duty time/cycle remaining (in milliseconds)
     */
    onDutyTimeAvailable?: number;
    /**
     * Total Off Duty time logged for the Log date being presented
     */
    offDutyTime?: number;
    /**
     * Total time logged in Sleeper Berth for the Log date being presented
     */
    sleeperTime?: number;
    /**
     * Last cycle reset
     */
    last34hReset?: string;
    /**
     * Cycle remaining hours in the timezone of the home terminal of the driver. See the timezone field.
     */
    availableTime?: number;
    /**
     * Home terminal timezone for the driver.
     */
    homeTerminalTimezone?: string;
};

