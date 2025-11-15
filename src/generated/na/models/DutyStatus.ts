/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

import type { Coordinate } from './Coordinate';

/**
 * Duty status change
 */
export type DutyStatus = {
    /**
     * Driver ID
     */
    driverId?: string;
    /**
     * Driver name
     */
    driverName?: string;
    /**
     * Driver location
     */
    driverLocation?: string;
    /**
     * Time of duty status change
     */
    time?: string;
    /**
     * Vehicle odometer at duty status change
     */
    odometer?: number;
    /**
     * Vehicle engine hours at duty status change
     */
    engineHours?: number;
    /**
     * CMV power unit number
     */
    cmvPowerUnitNumber?: string;
    /**
     * Driver remark
     */
    remark?: string;
    location?: Coordinate;
    /**
     * Duty status type
     */
    status?: 'DRIVING' | 'OFF_DUTY' | 'SLEEPER_BERTH' | 'ON_DUTY' | 'OFF_PC' | 'ON_YM';
};

