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
    weightType?: string;
    vin?: string;
    /**
     * Allowed values are VEHICLE, ASSET or TRAILER
     */
    vehicleType?: string;
    /**
     * Required when vehicleType is ASSET. Allowed values are Backhoe, Compactor/Rollers, Crane, Boat, Dozer, Excavator, Fork Lift, Grader, Harvester, Off Road Tractor, Off Road Trailer, Off Road Truck/Vehicle, Plant Equipment/Attachment, Scraper, Skidder, Trencher, Wheel Loader, Offroad Bike, Miller, Paver, Bob cat, Shuttle buggy, Concrete Mixing Bowl
     */
    assetType?: string;
};

