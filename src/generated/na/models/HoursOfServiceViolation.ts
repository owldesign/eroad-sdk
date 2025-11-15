/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

/**
 * Hours of service for the driver
 */
export type HoursOfServiceViolation = {
    /**
     * Driver unique identifier
     */
    driverId?: string;
    /**
     * Driver name
     */
    driverName?: string;
    /**
     * CMV power unit number
     */
    cmvPowerUnitNumber?: string;
    /**
     * Start date of the violation
     */
    date?: string;
    /**
     * Violation type
     */
    type?: 'REST_BREAK_VIOLATION' | 'ELEVEN_HOUR_DRIVING_LIMIT' | 'FOURTEEN_HOUR_DUTY_LIMIT' | 'ON_DUTY_LIMIT';
};

