/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

/**
 * Id is a required field to identify the vehicle. Vehicle ID is read-only. See each field for restrictions. To change the fleets a vehicle belongs to use the fleets API.
 */
export type VehicleUpdate = {
    /**
     * Required to identify the vehicle. ID is read-only
     */
    readonly id?: string;
    /**
     * This updates the displayName of the vehicle. The value must be unique in the org. The value must not be greater than 10 characters.
     */
    name?: string;
    /**
     * Supports alpha-numeric values only
     */
    assetCode?: string;
    /**
     * Supports alpha-numeric values only
     */
    costCentre?: string;
};

