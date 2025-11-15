/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

import type { GpsFix } from './GpsFix';
import type { Input } from './Input';
import type { TrailerList } from './TrailerList';

export type VehicleCurrentState = {
    /**
     * The unique identifier for the Vehicle
     */
    readonly id?: string;
    /**
     * Status of the vehicle ignition or trailer connected state.
     */
    status?: 'IGNITION_ON' | 'IGNITION_OFF' | 'CONNECTED' | 'DISCONNECTED' | 'PIGGYBACK';
    /**
     * Status of the trailer connection
     */
    trailerConnected?: 'UNKNOWN' | 'YES' | 'NO';
    trailerList?: TrailerList;
    gpsFix?: GpsFix;
    /**
     * Accumulated total reading of the distance recorder in requested unit (default kilometres).
     */
    distanceReading?: number;
    /**
     * Synchronized odometer in requested unit (default kilometres) (vehicle odometer)
     */
    odometer?: number;
    /**
     * Odometer recorded at time of installation in requested unit
     */
    odometerAtInstall?: number;
    /**
     * Engine hours since the device was installed (ignition On to Off)
     */
    engineHours?: number;
    /**
     * The reverse geocoded readable location (optional).
     */
    readableLocation?: string;
    /**
     * Unique Identifier of the driver
     */
    currentDriverId?: string;
    /**
     * Bill of lading number
     */
    billOfLading?: string;
    /**
     * Contains a list of only enabled inputs
     */
    inputs?: Array<Input>;
};

