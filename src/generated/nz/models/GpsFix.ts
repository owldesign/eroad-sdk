/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

import type { Coordinate } from './Coordinate';

/**
 * Contains GPS fix data
 */
export type GpsFix = {
    /**
     * UTC date and time of the transaction.
     */
    timestamp?: string;
    coordinate?: Coordinate;
    /**
     * Direction the vehicle is heading 0-359 degrees.
     */
    courseOverGround?: number;
    /**
     * Speed of the vehicle in kph.
     */
    speedKph?: number;
    /**
     * Horizontal accuracy of the GPS in meters.
     */
    gpsAccuracy?: number;
};

