/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

import type { Fleet } from './Fleet';

export type Vehicle = {
    /**
     * Required when updating a vehicle
     */
    readonly id?: string;
    name: string;
    /**
     * Required when vehicleType is VEHICLE
     */
    registrationPlate?: string;
    /**
     * In format "CountryCode-StateCode". For New Zealand, use code "NZ". For Australia see http://en.wikipedia.org/wiki/ISO_3166-2:AU (Example code: "AU-NSW" for "New South Wales"). For United States see http://en.wikipedia.org/wiki/ISO_3166-2:US (Example code "US-OR" for "Oregon")
     */
    registrationState?: string;
    /**
     * Required when vehicleType is VEHICLE
     */
    make?: string;
    model?: string;
    year?: number;
    /**
     * Required when vehicleType is VEHICLE or TRAILER. Allowed values are 1 to 9
     */
    axles?: number;
    /**
     * Required when vehicleType is VEHICLE or TRAILER. Allowed values are HEAVY, LIGHT. Defaults to NA if not provided when creating vehicle and vehicleType is ASSET
     */
    weightType?: 'HEAVY' | 'LIGHT' | 'NA';
    rucVehicleStatus?: boolean;
    vin?: string;
    /**
     * Required when rucVehicleStatus is true and vehicleType is VEHICLE or TRAILER
     */
    huboSerialNumber?: string;
    assetCode?: string;
    costCentre?: string;
    /**
     * Allowed values are VEHICLE, ASSET or TRAILER
     */
    vehicleType: 'VEHICLE' | 'ASSET' | 'TRAILER';
    /**
     * Required when vehicleType is ASSET. Allowed values are Backhoe, Compactor/Rollers, Crane, Boat, Dozer, Excavator, Fork Lift, Grader, Harvester, Off Road Tractor, Off Road Trailer, Off Road Truck/Vehicle, Plant Equipment/Attachment, Scraper, Skidder, Trencher, Wheel Loader, Offroad Bike, Miller, Paver, Bob cat, Shuttle buggy, Concrete Mixing Bowl
     */
    assetType?: string;
    /**
     * A Vehicle needs to be in at least one fleet. Fleet is required when creating Vehicle
     */
    fleets?: Array<Fleet>;
};

