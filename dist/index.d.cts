type ApiRequestOptions$1 = {
    readonly method: 'GET' | 'PUT' | 'POST' | 'DELETE' | 'OPTIONS' | 'HEAD' | 'PATCH';
    readonly url: string;
    readonly path?: Record<string, any>;
    readonly cookies?: Record<string, any>;
    readonly headers?: Record<string, any>;
    readonly query?: Record<string, any>;
    readonly formData?: Record<string, any>;
    readonly body?: any;
    readonly mediaType?: string;
    readonly responseHeader?: string;
    readonly errors?: Record<number, string>;
};

type ApiResult$1 = {
    readonly url: string;
    readonly ok: boolean;
    readonly status: number;
    readonly statusText: string;
    readonly body: any;
};

declare class ApiError$1 extends Error {
    readonly url: string;
    readonly status: number;
    readonly statusText: string;
    readonly body: any;
    readonly request: ApiRequestOptions$1;
    constructor(request: ApiRequestOptions$1, response: ApiResult$1, message: string);
}

declare class CancelError$1 extends Error {
    constructor(message: string);
    get isCancelled(): boolean;
}
interface OnCancel$1 {
    readonly isResolved: boolean;
    readonly isRejected: boolean;
    readonly isCancelled: boolean;
    (cancelHandler: () => void): void;
}
declare class CancelablePromise$1<T> implements Promise<T> {
    #private;
    constructor(executor: (resolve: (value: T | PromiseLike<T>) => void, reject: (reason?: any) => void, onCancel: OnCancel$1) => void);
    get [Symbol.toStringTag](): string;
    then<TResult1 = T, TResult2 = never>(onFulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | null, onRejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | null): Promise<TResult1 | TResult2>;
    catch<TResult = never>(onRejected?: ((reason: any) => TResult | PromiseLike<TResult>) | null): Promise<T | TResult>;
    finally(onFinally?: (() => void) | null): Promise<T>;
    cancel(): void;
    get isCancelled(): boolean;
}

type Resolver$1<T> = (options: ApiRequestOptions$1) => Promise<T>;
type Headers$1 = Record<string, string>;
type OpenAPIConfig$1 = {
    BASE: string;
    VERSION: string;
    WITH_CREDENTIALS: boolean;
    CREDENTIALS: 'include' | 'omit' | 'same-origin';
    TOKEN?: string | Resolver$1<string> | undefined;
    USERNAME?: string | Resolver$1<string> | undefined;
    PASSWORD?: string | Resolver$1<string> | undefined;
    HEADERS?: Headers$1 | Resolver$1<Headers$1> | undefined;
    ENCODE_PATH?: ((path: string) => string) | undefined;
};
declare const OpenAPI$1: OpenAPIConfig$1;

/**
 * WGS84 latitude and longitude for the site.
 */
type Coordinate$1 = {
    latitude?: number;
    longitude?: number;
};

type DriverLicence$1 = {
    /**
     * Qualification type.
     */
    type: string;
    /**
     * The license number.
     */
    number: string;
    /**
     * License jurisdiction specified as [COUNTRY_CODE](-[STATE_CODE]). Not applicable for NZ Driver licences.
     */
    jurisdiction: string;
    /**
     * Indicates whether the license is primary or not. First licence becomes primary is not explicitly specified.
     */
    isPrimary?: boolean;
    /**
     * The driver's license expiration date specified as YYYY-MM-DD.
     */
    expiration?: string;
    /**
     * Classification of the license.
     */
    classification?: string;
    /**
     * Endorsements of the license. Not applicable for NZ Driver licences.
     */
    endorsements?: string;
    /**
     * Restrictions of the license. Not applicable for NZ Driver licences.
     */
    restrictions?: string;
};

type Group$1 = {
    id?: string;
    name: string;
};

type Driver$1 = {
    /**
     * The unique id of the driver
     */
    id?: string;
    /**
     * The first name of the driver
     */
    firstName: string;
    /**
     * The last name of the driver
     */
    lastName: string;
    /**
     * The organisation wide unique alias of the driver. Defaults to `[First character of the 'First name'].['Last name']`
     */
    alias?: string;
    /**
     * The driver's email
     */
    email?: string;
    /**
     * The driver's mobile phone number
     */
    mobileNumber?: string;
    /**
     * The driver's PIN code
     */
    pin?: string;
    /**
     * The group driver should belong to. It should be an existing group.
     */
    groups: Array<Group$1>;
    /**
     * The driver's licenses. First one becomes primary if not specified explicitly.
     */
    licenses: Array<DriverLicence$1>;
    active?: boolean;
    /**
     * The driver's hours of service
     */
    hoursOfService?: string;
    /**
     * The driver's Terminal name
     */
    terminal?: string;
    /**
     * The driver's external identifier
     */
    driverExternalId?: string;
};

type DriverPart$1 = {
    /**
     * The first name of the driver
     */
    firstName?: string;
    /**
     * The last name of the driver
     */
    lastName?: string;
    /**
     * The organisation wide unique alias of the driver. Defaults to `[First character of the 'First name'].['Last name']`
     */
    alias?: string;
    /**
     * The driver's email
     */
    email?: string;
    /**
     * The driver's mobile phone number
     */
    mobileNumber?: string;
    /**
     * The driver's PIN code
     */
    pin?: string;
    /**
     * The driver's hours of service
     */
    hoursOfService?: string;
    /**
     * The driver's Terminal name
     */
    terminal?: string;
    /**
     * The driver's external identifier
     */
    driverExternalId?: string;
    /**
     * The unique gids of the groups the driver should belong to. The groups should already exist.
     */
    groupIds?: Array<string>;
};

type DriverResponse$1 = {
    /**
     * The number of results retrieved.
     */
    count?: number;
    /**
     * The index of the first entry to retrieve.
     */
    offset?: number;
    /**
     * The total number of drivers retrieved by the query.
     */
    total?: number;
    drivers?: Array<Driver$1>;
};

type ErrorModel$1 = {
    code: number;
    message: string;
};

type Fleet$1 = {
    readonly id?: string;
    name: string;
};

type FleetResponse$1 = {
    /**
     * The number of results retrieved.
     */
    count: number;
    /**
     * The index of the first entry to retrieve.
     */
    offset: number;
    /**
     * The total number of fleets retrieved by the query.
     */
    total: number;
    fleets?: Array<Fleet$1>;
};

type Geofence$1 = {
    /**
     * Unique identifier of the Geofence.
     */
    readonly id?: string;
    /**
     * The name of the Geofence.
     */
    name: string;
    /**
     * Type of the geofence. Acceptable values are: DEPOT, CUSTOMER, SUPPLIER. Defaults to CUSTOMER.
     */
    types?: Array<string>;
    /**
     * The Geofence shape is defined as in the Well-Known Text(WKT) format. SRID:4326 spatial referencing system is used.
     */
    shape: string;
};

type GeofenceEvent$1 = {
    /**
     * Vehicle unique identifier.
     */
    vehicleId?: string;
    /**
     * Geofence unique identifier.
     */
    geofenceId?: string;
    /**
     * Time when entry/exit event has actually occurred.
     */
    entryTime?: string;
    /**
     * Time when entry/exit event has actually occurred.
     */
    exitTime?: string;
    /**
     * Odometer reading when entry event has actually occurred.
     */
    entryOdometer?: number;
    /**
     * Odometer reading when exit event has actually occurred.
     */
    exitOdometer?: number;
    /**
     * Geofence event type.
     */
    eventType?: 'ENTRY' | 'EXIT';
};

type GeofenceEventTransaction$1 = {
    /**
     * Unique identifier for the Geofence event transaction.
     */
    readonly id?: string;
    /**
     * Time of the operation. All timestamps are in UTC.
     */
    timestamp?: string;
    geofenceEvent?: GeofenceEvent$1;
};

type GeofenceEventTransactionResponse$1 = {
    /**
     * The number of results.
     */
    count: number;
    transactions?: Array<GeofenceEventTransaction$1>;
};

type GeofenceResponse$1 = {
    /**
     * The number of results retrieved.
     */
    count: number;
    /**
     * The index of the first entry to retrieve.
     */
    offset: number;
    /**
     * The total number of geofences retrieved by the query.
     */
    total: number;
    geofences?: Array<Geofence$1>;
};

/**
 * Contains GPS fix data
 */
type GpsFix$1 = {
    /**
     * UTC date and time of the transaction.
     */
    timestamp?: string;
    coordinate?: Coordinate$1;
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

type GroupData$1 = {
    groupIds?: Array<string>;
};

type GroupResponse$1 = {
    /**
     * The number of results retrieved.
     */
    count: number;
    /**
     * The index of the first entry to retrieve.
     */
    offset: number;
    /**
     * The total number of groups retrieved by the query.
     */
    total: number;
    groups?: Array<Group$1>;
};

type Input$1 = {
    /**
     * The number of input
     */
    number?: number;
    /**
     * The name of input
     */
    name?: string;
    /**
     * The value of input
     */
    value?: 'ON' | 'OFF';
};

type MessageAddress$1 = {
    /**
     * Sender/recipient unique identifier. Required for recipient and ignored for sender.
     */
    id: string;
    /**
     * Type of the entity.
     */
    addressType: 'VEHICLE' | 'API';
    /**
     * Sender/recipient alias. For recipient: it should be either empty or match display name of the vehicle. For sender: this field is required.
     */
    alias?: string;
};

type Message$1 = {
    /**
     * Unique identifier of the message.
     */
    readonly id?: string;
    recipient?: MessageAddress$1;
    sender?: MessageAddress$1;
    /**
     * Body of the message.
     */
    body?: string;
    /**
     * Message status.
     */
    status?: 'SENT' | 'CREATED' | 'READ' | 'RECEIVED';
    /**
     * Time when the message has actually been sent.
     */
    timestamp?: number;
};

type RadialGeofence$1 = {
    /**
     * The name of the Geofence.
     */
    name: string;
    /**
     * The latitude of the centre of the Geofence. Defaults to 0.0 for empty input.
     */
    latitude: number;
    /**
     * The longitude of the centre of the Geofence. Defaults to 0.0 for empty input.
     */
    longitude: number;
    /**
     * The radius in meters of the Geofence.
     */
    size: number;
    /**
     * Type of the geofence. Acceptable values are: DEPOT, CUSTOMER, SUPPLIER. Defaults to CUSTOMER.
     */
    types?: Array<string>;
};

type SubmitShippingDocumentNumberRequest$1 = {
    /**
     * Driver GID or alias
     */
    driverId: string;
    /**
     * Shipping document number. Must be 40 characters or less, and must not contain '&' character
     */
    shippingDocumentNumber: string;
    /**
     * Timestamp for start time. In UTC.
     */
    startTime?: string;
    annotation?: string;
};

type Terminal$1 = {
    /**
     * The unique id of the terminal
     */
    id?: string;
    /**
     * Terminal name
     */
    name?: string;
    /**
     * Terminal timezone
     */
    timezone?: string;
    /**
     * The active status
     */
    active?: boolean;
    isDefault?: boolean;
    usDotNumber?: string;
    carrierName?: string;
};

type TerminalResponse$1 = {
    terminals?: Array<Terminal$1>;
};

/**
 * List of trailer names that are connected
 */
type TrailerList$1 = {
    trailerName?: Array<string>;
};

type UpdateDriverInput$1 = {
    /**
     * The unique id of the driver
     */
    id?: string;
    /**
     * The first name of the driver
     */
    firstName: string;
    /**
     * The last name of the driver
     */
    lastName: string;
    /**
     * The organisation wide unique alias of the driver. Defaults to `[First character of the 'First name'].['Last name']`
     */
    alias?: string;
    /**
     * The driver's email
     */
    email?: string;
    /**
     * The driver's mobile phone number
     */
    mobileNumber?: string;
    /**
     * The driver's PIN code
     */
    pin?: string;
    /**
     * The driver's hours of service
     */
    hoursOfService?: string;
    /**
     * The driver's Terminal name
     */
    terminal?: string;
    /**
     * The driver's external identifier
     */
    driverExternalId?: string;
    /**
     * The unique gids of the groups the driver should belong to. The groups should already exist.
     */
    groupIds?: Array<string>;
};

type Vehicle$1 = {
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
    fleets?: Array<Fleet$1>;
};

type VehicleCurrentState$1 = {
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
    trailerList?: TrailerList$1;
    gpsFix?: GpsFix$1;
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
    inputs?: Array<Input$1>;
};

type VehicleCurrentStateSearchResult$1 = {
    /**
     * Count of the total results available based on the search parameters
     */
    totalResultCount?: number;
    /**
     * Contains a list of vehicleCurrentState
     */
    results?: Array<VehicleCurrentState$1>;
};

type VehicleResponse$1 = {
    /**
     * The number of results retrieved.
     */
    count: number;
    /**
     * The index of the first entry to retrieve.
     */
    offset: number;
    /**
     * The total number of vehicles retrieved by the query.
     */
    total: number;
    vehicles?: Array<Vehicle$1>;
};

/**
 * Id is a required field to identify the vehicle. Vehicle ID is read-only. See each field for restrictions. To change the fleets a vehicle belongs to use the fleets API.
 */
type VehicleUpdate$1 = {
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

declare class DriverService$1 {
    /**
     * Allows you to retrieve the full list of drivers or search for a driver
     * @returns DriverResponse List of drivers
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static getDrivers({ searchString, limit, offset, driverExternalId, }: {
        /**
         * Allows you to Search a driver by First Name or Last Name or Alias
         */
        searchString?: string;
        /**
         * Number of results to retrieve
         */
        limit?: number;
        /**
         * The index of the first entry to retrieve.
         */
        offset?: number;
        /**
         * Allows you to get a driver by driverExternalId
         */
        driverExternalId?: string;
    }): CancelablePromise$1<DriverResponse$1 | ErrorModel$1>;
    /**
     * Use this endpoint to create drivers. A driver should have at least one fleet and one license. The first name, last name, alias, license number, jurisdiction and the license expiration date are mandatory fields.
     * @returns ErrorModel Error occurred
     * @returns Driver Driver created successfully
     * @throws ApiError
     */
    static addDriver({ body, }: {
        /**
         * The Driver object to be created
         */
        body: Driver$1;
    }): CancelablePromise$1<ErrorModel$1 | Driver$1>;
    /**
     * Allows you to update a driver
     * Should not use this api to deactivate/reactivate a Driver. Please use DELETE method to deactivate and PATCH /drivers/{id}/reactivation to reactivate a driver
     * @returns ErrorModel Error occurred
     * @returns Driver Driver updated successfully
     * @throws ApiError
     */
    static updateDriver({ body, }: {
        /**
         * The Driver object to update
         */
        body: UpdateDriverInput$1;
    }): CancelablePromise$1<ErrorModel$1 | Driver$1>;
    /**
     * By default this method return active driver only. If you want to receive an inactive driver, use queryParam: active=false
     * @returns Driver The driver object
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static getDriverById({ id, active, }: {
        /**
         * The identifier of the driver to get
         */
        id: string;
        /**
         * Return active driver if active=true, otherwise return inactive driver (if any). By default active=true
         */
        active?: boolean;
    }): CancelablePromise$1<Driver$1 | ErrorModel$1>;
    /**
     * Use this endpoint to remove a driver (deactivate a driver)
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static deleteDriver({ id, }: {
        /**
         * The identifier of the driver to remove
         */
        id: string;
    }): CancelablePromise$1<ErrorModel$1>;
    /**
     * Allow to partial update a driver. This method does not support to set property as null.
     * @returns Driver Driver update successfully
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static updateDriverPart({ id, body, }: {
        /**
         * The identifier of the driver to partial update
         */
        id: string;
        /**
         * The DriverPart object
         */
        body: DriverPart$1;
    }): CancelablePromise$1<Driver$1 | ErrorModel$1>;
    /**
     * Allow to reactivate an inactive driver. Do nothing in case the given driver is active
     * @returns Driver Driver successfully reactive
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static reactivateDriver({ id, }: {
        /**
         * The identifier of the driver to reactivate
         */
        id: string;
    }): CancelablePromise$1<Driver$1 | ErrorModel$1>;
    /**
     * Use this endpoint to remove a driver from groups
     * @returns Driver Driver removed successfully from fleets
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static removeDriverFromGroups({ driverId, groupData, }: {
        /**
         * Driver UUID
         */
        driverId: string;
        /**
         * List of group gids
         */
        groupData: GroupData$1;
    }): CancelablePromise$1<Driver$1 | ErrorModel$1>;
}

declare class FleetService$1 {
    /**
     * Allows you to retrieve the full list of fleets
     * @returns FleetResponse List of fleets
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static getFleets({ limit, offset, }: {
        /**
         * Number of results to retrieve
         */
        limit?: number;
        /**
         * The index of the first entry to retrieve.
         */
        offset?: number;
    }): CancelablePromise$1<FleetResponse$1 | ErrorModel$1>;
    /**
     * Allows you to create a fleet
     * @returns ErrorModel Error occurred
     * @returns Fleet Fleet created successfully
     * @throws ApiError
     */
    static addFleet({ body, }: {
        /**
         * The unique name for the fleet
         */
        body: Fleet$1;
    }): CancelablePromise$1<ErrorModel$1 | Fleet$1>;
    /**
     * Allows you to retrieve a fleet
     * @returns Fleet The fleet object
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static getFleetById({ id, }: {
        /**
         * The identifier of the fleet to get
         */
        id: string;
    }): CancelablePromise$1<Fleet$1 | ErrorModel$1>;
    /**
     * Allows you to update a fleet
     * @returns Fleet Fleet updated successfully
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static updateFleet({ id, body, }: {
        /**
         * The identifier of the fleet to get
         */
        id: string;
        /**
         * The fleet to update
         */
        body: Fleet$1;
    }): CancelablePromise$1<Fleet$1 | ErrorModel$1>;
    /**
     * Allows you to remove a fleet
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static deleteFleet({ id, }: {
        /**
         * The identifier of the fleet to remove
         */
        id: string;
    }): CancelablePromise$1<ErrorModel$1>;
    /**
     * Allows you to retrieve all the vehicles in a fleet
     * @returns VehicleResponse List of vehicles
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static findVehiclesByFleetId({ id, limit, offset, }: {
        /**
         * The identifier of the fleet
         */
        id: string;
        /**
         * Number of results to retrieve
         */
        limit?: number;
        /**
         * The index of the first entry to retrieve.
         */
        offset?: number;
    }): CancelablePromise$1<VehicleResponse$1 | ErrorModel$1>;
    /**
     * Allows you to add a vehicle to the fleet
     * @returns any Vehicle added successfully
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static addVehicleToFleet({ fleetId, vehicleId, }: {
        /**
         * The identifier of the fleet
         */
        fleetId: string;
        /**
         * The identifier of the vehicle
         */
        vehicleId: string;
    }): CancelablePromise$1<any | ErrorModel$1>;
    /**
     * Allows you to remove a vehicle from the fleet without deleting the actual vehicle.
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static removeVehicleFromFleet({ fleetId, vehicleId, }: {
        /**
         * The identifier of the fleet
         */
        fleetId: string;
        /**
         * The identifier of the vehicle
         */
        vehicleId: string;
    }): CancelablePromise$1<ErrorModel$1>;
}

declare class GeofenceService$1 {
    /**
     * Create a new polygon Geofence. Geofences can be created to mark the boundaries of work sites or customer sites. The Geofence shape is defined as in the Well-Known Text(WKT) format. The WKT string passed is restricted to a PLOYGON type. SRID:4326 spatial referencing system needs to be used.
     *
     * The lat/long points are in order the polygon is to be drawn and the last point matches the first one to complete the polygon. An example WKT input which creates a POLYGON with the edges as lat/long:
     *
     * POLYGON((-119.75372314453125 37.998732918380334,-119.4049072265625 37.998732918380334,-119.4049072265625 37.68205422759398,-119.75372314453125 37.68205422759398,-119.75372314453125 37.998732918380334))
     * @returns Geofence Geofence has been successfully created. Retrieves the new Geofence along with generated unique identifier.
     * @throws ApiError
     */
    static createGeofence({ body, }: {
        /**
         * The Geofence to create.
         */
        body: Geofence$1;
    }): CancelablePromise$1<Geofence$1>;
    /**
     * Allows you to retrieve the list of Geofences that satisfy the criteria. If lat/long is provided, it will retrieve all Geofences which fall within the co-ordinates. It will also retrieve all Geofences for the organisation if no criteria is specified.
     * @returns GeofenceResponse List of Geofences that satisfy the criteria.
     * @throws ApiError
     */
    static getGeofences({ latitude, longitude, limit, offset, }: {
        /**
         * Latitude of the associated Geofence. Should be passed only along with longitude.
         */
        latitude?: number;
        /**
         * Longitude of the associated Geofence Should be passed only along with latitude.
         */
        longitude?: number;
        /**
         * Number of results to retrieve. Default is 20.
         */
        limit?: number;
        /**
         * The index of the first entry to retrieve. Default is 0.
         */
        offset?: number;
    }): CancelablePromise$1<GeofenceResponse$1>;
    /**
     * A utility endpoint to create a new Geofence with center point at 'latitude','longitude' of size 'size' in meters. This endpoint simplifies Geofence creation for clients which do not need complex shapes. An octagon shaped Geofence will be created in the system. This will retrieve the Geofence that is created.
     * @returns Geofence Geofence has been successfully created. Retrieves the new Geofence along with generated unique identifier.
     * @throws ApiError
     */
    static createRadialGeofence({ body, }: {
        /**
         * The Geofence to create.
         */
        body: RadialGeofence$1;
    }): CancelablePromise$1<Geofence$1>;
    /**
     * Allows you to retrieve the Geofence for the given id. This is useful to retrieve specific Geofences if the id is known.
     * @returns Geofence The Geofence object.
     * @throws ApiError
     */
    static getGeofenceById({ id, }: {
        /**
         * Geofence unique identifier
         */
        id: string;
    }): CancelablePromise$1<Geofence$1>;
    /**
     * Allows you to update a polygon Geofence.
     * @returns Geofence Geofence has been successfully updated. Retrieves the updated Geofence.
     * @throws ApiError
     */
    static updateGeofence({ id, body, }: {
        /**
         * Geofence unique identifier
         */
        id: string;
        /**
         * The Geofence to update.
         */
        body: Geofence$1;
    }): CancelablePromise$1<Geofence$1>;
    /**
     * Allows you to delete a Geofence.
     * @returns void
     * @throws ApiError
     */
    static deleteGeofence({ id, }: {
        /**
         * Geofence unique identifier
         */
        id: string;
    }): CancelablePromise$1<void>;
    /**
     * Allows you to retrieve an append only transaction log of Messages within the organization. An entry will be added to the transaction log whenever a new message is submitted with a ‘CREATE’ operation, and then any subsequent changes will be published as an UPDATE operation ‘UPDATE’. Typically status changes will be published as 'UPDATE' operations.
     *
     * This is an append only stream of changes the Message went through. Typically, these are useful for monitoring a particular resource for changes from an external system. For example, you might be interested in monitoring messages for your organisation or just the for a particular vehicle and could use this stream for that purpose. This stream contains data for only the last '7 days'. The 'startAfterId' is used as a cursor into the stream, to resume where you left off, simply provide the last transaction id that was processed and only data after that cursor will be returned. If you reach the tip of the stream, you can wait for a period of time, then re-submit the same ‘startAfterId’ to see if any new events have arrived. It is recommended that you wait for at least 1 second between API calls to the stream (a rate limit may apply). If no startAfterId is provided the stream starts returning data from the begining of the 7 day period.
     * @returns GeofenceEventTransactionResponse Retrieves the list of Geofence entry/exit events
     * @throws ApiError
     */
    static getGeofenceEventStream({ vehicleId, startAfterId, geofenceId, limit, }: {
        /**
         * The Unique Identifier of the vehicle. This can be extracted by calling the Vehicle API
         */
        vehicleId: string;
        /**
         * Record to start immediately after. If not specified, will start from the beginning.
         */
        startAfterId?: string;
        /**
         * Filter by geofence ID. If not specified, all geofences will be included.
         */
        geofenceId?: string;
        /**
         * Number of results to retrieve. Default is 1000.
         */
        limit?: number;
    }): CancelablePromise$1<GeofenceEventTransactionResponse$1>;
}

declare class GroupService$1 {
    /**
     * Allows you to retrieve the full list of groups or search by name
     * @returns GroupResponse List of groups
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static getGroups({ limit, offset, }: {
        /**
         * Number of results to retrieve
         */
        limit?: number;
        /**
         * The index of the first entry to retrieve.
         */
        offset?: number;
    }): CancelablePromise$1<GroupResponse$1 | ErrorModel$1>;
    /**
     * Allows you to create a group
     * @returns ErrorModel Error occurred
     * @returns Group Group created successfully
     * @throws ApiError
     */
    static addGroup({ body, }: {
        /**
         * The unique name for the group
         */
        body: Group$1;
    }): CancelablePromise$1<ErrorModel$1 | Group$1>;
    /**
     * Allows you to retrieve a group
     * @returns Group The group object
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static getGroupById({ id, }: {
        /**
         * The identifier of the group to get
         */
        id: string;
    }): CancelablePromise$1<Group$1 | ErrorModel$1>;
    /**
     * Allows you to update a group
     * @returns Group Group updated successfully
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static updateGroup({ id, body, }: {
        /**
         * The identifier of the group to get
         */
        id: string;
        /**
         * The group to update
         */
        body: Group$1;
    }): CancelablePromise$1<Group$1 | ErrorModel$1>;
    /**
     * Allows you to remove a group
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static deleteGroup({ id, }: {
        /**
         * The identifier of the group to remove
         */
        id: string;
    }): CancelablePromise$1<ErrorModel$1>;
}

declare class MessageService$1 {
    /**
     * Sends the message to the specified address. Message sending is asynchronous and the client can look up the message using the id to check the status.
     * @returns Message Retrieves the new message along with generated unique identifier.
     * @throws ApiError
     */
    static sendMessages({ body, }: {
        /**
         * The message to send.
         */
        body: Message$1;
    }): CancelablePromise$1<Message$1>;
    /**
     * Get message by unique identifier. This is useful to retrieve specific messages to check the status.
     * @returns Message Message associated with given unique identifier.
     * @throws ApiError
     */
    static getMessageById({ id, }: {
        /**
         * Message unique identifier.
         */
        id: string;
    }): CancelablePromise$1<Message$1>;
}

declare class ShippingdocumentnumberService$1 {
    /**
     * Submit a Bill of Lading (Shipping Document Number)
     * @returns any Shipping Document Number has been successfully submitted.
     * @throws ApiError
     */
    static submitShippingDocumentNumber({ body, }: {
        /**
         * The request object for a Shipping Document Number.
         */
        body: SubmitShippingDocumentNumberRequest$1;
    }): CancelablePromise$1<any>;
}

declare class TerminalService$1 {
    /**
     * Return all terminals object
     * @returns TerminalResponse The terminal object
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static getTerminals(): CancelablePromise$1<TerminalResponse$1 | ErrorModel$1>;
}

declare class VehicleService$1 {
    /**
     * Allows you to retrieve all the vehicles in a fleet
     * @returns VehicleResponse List of vehicles
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static findVehiclesByFleetId({ id, limit, offset, }: {
        /**
         * The identifier of the fleet
         */
        id: string;
        /**
         * Number of results to retrieve
         */
        limit?: number;
        /**
         * The index of the first entry to retrieve.
         */
        offset?: number;
    }): CancelablePromise$1<VehicleResponse$1 | ErrorModel$1>;
    /**
     * Allows you to add a vehicle to the fleet
     * @returns any Vehicle added successfully
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static addVehicleToFleet({ fleetId, vehicleId, }: {
        /**
         * The identifier of the fleet
         */
        fleetId: string;
        /**
         * The identifier of the vehicle
         */
        vehicleId: string;
    }): CancelablePromise$1<any | ErrorModel$1>;
    /**
     * Allows you to remove a vehicle from the fleet without deleting the actual vehicle.
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static removeVehicleFromFleet({ fleetId, vehicleId, }: {
        /**
         * The identifier of the fleet
         */
        fleetId: string;
        /**
         * The identifier of the vehicle
         */
        vehicleId: string;
    }): CancelablePromise$1<ErrorModel$1>;
    /**
     * Allows you to retrieve the list of vehicles for given criteria. The full list is retrieved if criteria is not provided.
     * @returns VehicleResponse List of vehicles
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static findVehicles({ vin, name, registrationPlate, assetCode, limit, offset, includeActiveHubo, }: {
        /**
         * VIN of the vehicle to search by
         */
        vin?: string;
        /**
         * Name of the vehicle to search by
         */
        name?: string;
        /**
         * Registration Plate of the vehicle to search by
         */
        registrationPlate?: string;
        /**
         * Asset Code of the vehicle to search by
         */
        assetCode?: string;
        /**
         * Number of results to retrieve
         */
        limit?: number;
        /**
         * The index of the first entry to retrieve.
         */
        offset?: number;
        /**
         * Whether or not to include active hubo serial number into response. In case turned on, will not return machines without active ehubo.
         */
        includeActiveHubo?: boolean;
    }): CancelablePromise$1<VehicleResponse$1 | ErrorModel$1>;
    /**
     * Allows you to create a vehicle. There are a few mandatory fields such as the name, registration plate, make, axles and fleet name. The Manufacture Year must be in the format: YYYY.
     * @returns ErrorModel Error occurred
     * @returns Vehicle Vehicle created successfully
     * @throws ApiError
     */
    static addVehicle({ body, }: {
        /**
         * The vehicle object to be created
         */
        body: Vehicle$1;
    }): CancelablePromise$1<ErrorModel$1 | Vehicle$1>;
    /**
     * Allows you to update a Vehicle
     * @returns Vehicle Vehicle updated successfully
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static updateVehicle({ body, }: {
        /**
         * The vehicle to update
         */
        body: VehicleUpdate$1;
    }): CancelablePromise$1<Vehicle$1 | ErrorModel$1>;
    /**
     * Allows you to retrieve a vehicle by identifier
     * @returns Vehicle Vehicle updated successfully
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static getVehicleById({ id, includeActiveHubo, }: {
        /**
         * The identifier of the vehicle to get
         */
        id: string;
        /**
         * Whether or not to include active hubo serial number into response. In case turned on, will not return machines without active hubo.
         */
        includeActiveHubo?: boolean;
    }): CancelablePromise$1<Vehicle$1 | ErrorModel$1>;
    /**
     * Allows you to remove a vehicle
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static removeVehicle({ id, }: {
        /**
         * The identifier of the vehicle to remove
         */
        id: string;
    }): CancelablePromise$1<ErrorModel$1>;
    /**
     * Allows you to retrieve the vehicle current state. This endpoint retrieves the location, speed, distance readings, engine hours and enabled inputs.
     * List of vehicle states, that satisfy provided criteria
     * @returns VehicleCurrentStateSearchResult List of vehicle states, that satisfy provided criteria
     * @throws ApiError
     */
    static findCurrentState({ searchString, id, fleetId, orderBy, desc, firstResult, maxResult, distanceUnit, }: {
        /**
         * Fuzzy search on plate or display name
         */
        searchString?: string;
        /**
         * The unique id of vehicle
         */
        id?: string;
        /**
         * The unique id of fleet. Only vehicles which are part of this fleet will be retrieved.
         */
        fleetId?: string;
        /**
         * Field to sort by. Could be: DISPLAY_NAME, PLATE or UNIT_SERIAL_NUMBER. Default is DISPLAY_NAME.
         */
        orderBy?: string;
        /**
         * Descending order of entries
         */
        desc?: boolean;
        /**
         * Used to provide paging of result set
         */
        firstResult?: number;
        /**
         * Limit of entries to retrieve
         */
        maxResult?: number;
        /**
         * Unit used for distance measurements, either 'KM' or 'MI'
         */
        distanceUnit?: 'KM' | 'MI';
    }): CancelablePromise$1<VehicleCurrentStateSearchResult$1>;
}

declare namespace NzApi {
  export { ApiError$1 as ApiError, CancelError$1 as CancelError, CancelablePromise$1 as CancelablePromise, type Coordinate$1 as Coordinate, type Driver$1 as Driver, type DriverLicence$1 as DriverLicence, type DriverPart$1 as DriverPart, type DriverResponse$1 as DriverResponse, DriverService$1 as DriverService, type ErrorModel$1 as ErrorModel, type Fleet$1 as Fleet, type FleetResponse$1 as FleetResponse, FleetService$1 as FleetService, type Geofence$1 as Geofence, type GeofenceEvent$1 as GeofenceEvent, type GeofenceEventTransaction$1 as GeofenceEventTransaction, type GeofenceEventTransactionResponse$1 as GeofenceEventTransactionResponse, type GeofenceResponse$1 as GeofenceResponse, GeofenceService$1 as GeofenceService, type GpsFix$1 as GpsFix, type Group$1 as Group, type GroupData$1 as GroupData, type GroupResponse$1 as GroupResponse, GroupService$1 as GroupService, type Input$1 as Input, type Message$1 as Message, type MessageAddress$1 as MessageAddress, MessageService$1 as MessageService, OpenAPI$1 as OpenAPI, type OpenAPIConfig$1 as OpenAPIConfig, type RadialGeofence$1 as RadialGeofence, ShippingdocumentnumberService$1 as ShippingdocumentnumberService, type SubmitShippingDocumentNumberRequest$1 as SubmitShippingDocumentNumberRequest, type Terminal$1 as Terminal, type TerminalResponse$1 as TerminalResponse, TerminalService$1 as TerminalService, type TrailerList$1 as TrailerList, type UpdateDriverInput$1 as UpdateDriverInput, type Vehicle$1 as Vehicle, type VehicleCurrentState$1 as VehicleCurrentState, type VehicleCurrentStateSearchResult$1 as VehicleCurrentStateSearchResult, type VehicleResponse$1 as VehicleResponse, VehicleService$1 as VehicleService, type VehicleUpdate$1 as VehicleUpdate };
}

type ApiRequestOptions = {
    readonly method: 'GET' | 'PUT' | 'POST' | 'DELETE' | 'OPTIONS' | 'HEAD' | 'PATCH';
    readonly url: string;
    readonly path?: Record<string, any>;
    readonly cookies?: Record<string, any>;
    readonly headers?: Record<string, any>;
    readonly query?: Record<string, any>;
    readonly formData?: Record<string, any>;
    readonly body?: any;
    readonly mediaType?: string;
    readonly responseHeader?: string;
    readonly errors?: Record<number, string>;
};

type ApiResult = {
    readonly url: string;
    readonly ok: boolean;
    readonly status: number;
    readonly statusText: string;
    readonly body: any;
};

declare class ApiError extends Error {
    readonly url: string;
    readonly status: number;
    readonly statusText: string;
    readonly body: any;
    readonly request: ApiRequestOptions;
    constructor(request: ApiRequestOptions, response: ApiResult, message: string);
}

declare class CancelError extends Error {
    constructor(message: string);
    get isCancelled(): boolean;
}
interface OnCancel {
    readonly isResolved: boolean;
    readonly isRejected: boolean;
    readonly isCancelled: boolean;
    (cancelHandler: () => void): void;
}
declare class CancelablePromise<T> implements Promise<T> {
    #private;
    constructor(executor: (resolve: (value: T | PromiseLike<T>) => void, reject: (reason?: any) => void, onCancel: OnCancel) => void);
    get [Symbol.toStringTag](): string;
    then<TResult1 = T, TResult2 = never>(onFulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | null, onRejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | null): Promise<TResult1 | TResult2>;
    catch<TResult = never>(onRejected?: ((reason: any) => TResult | PromiseLike<TResult>) | null): Promise<T | TResult>;
    finally(onFinally?: (() => void) | null): Promise<T>;
    cancel(): void;
    get isCancelled(): boolean;
}

type Resolver<T> = (options: ApiRequestOptions) => Promise<T>;
type Headers = Record<string, string>;
type OpenAPIConfig = {
    BASE: string;
    VERSION: string;
    WITH_CREDENTIALS: boolean;
    CREDENTIALS: 'include' | 'omit' | 'same-origin';
    TOKEN?: string | Resolver<string> | undefined;
    USERNAME?: string | Resolver<string> | undefined;
    PASSWORD?: string | Resolver<string> | undefined;
    HEADERS?: Headers | Resolver<Headers> | undefined;
    ENCODE_PATH?: ((path: string) => string) | undefined;
};
declare const OpenAPI: OpenAPIConfig;

/**
 * WGS84 latitude and longitude for the site.
 */
type Coordinate = {
    latitude?: number;
    longitude?: number;
};

type DriverLicence = {
    /**
     * Qualification type.
     */
    type: string;
    /**
     * The license number.
     */
    number: string;
    /**
     * License jurisdiction specified as [COUNTRY_CODE](-[STATE_CODE]). Not applicable for NZ Driver licences.
     */
    jurisdiction: string;
    /**
     * Indicates whether the license is primary or not. First licence becomes primary is not explicitly specified.
     */
    isPrimary?: boolean;
    /**
     * The driver's license expiration date specified as YYYY-MM-DD.
     */
    expiration?: string;
    /**
     * Classification of the license.
     */
    classification?: string;
    /**
     * Endorsements of the license. Not applicable for NZ Driver licences.
     */
    endorsements?: string;
    /**
     * Restrictions of the license. Not applicable for NZ Driver licences.
     */
    restrictions?: string;
};

type Group = {
    id?: string;
    name: string;
};

type Driver = {
    /**
     * The unique id of the driver
     */
    id?: string;
    /**
     * The first name of the driver
     */
    firstName: string;
    /**
     * The last name of the driver
     */
    lastName: string;
    /**
     * The organisation wide unique alias of the driver. Defaults to `[First character of the 'First name'].['Last name']`
     */
    alias?: string;
    /**
     * The driver's email
     */
    email?: string;
    /**
     * The driver's mobile phone number
     */
    mobileNumber?: string;
    /**
     * The driver's PIN code
     */
    pin?: string;
    /**
     * The group driver should belong to. It should be an existing group.
     */
    groups: Array<Group>;
    /**
     * The driver's licenses. First one becomes primary if not specified explicitly.
     */
    licenses: Array<DriverLicence>;
    active?: boolean;
    /**
     * The driver's hours of service
     */
    hoursOfService?: string;
    /**
     * The driver's Terminal name
     */
    terminal?: string;
    /**
     * The driver's external identifier
     */
    driverExternalId?: string;
};

type DriverPart = {
    /**
     * The first name of the driver
     */
    firstName?: string;
    /**
     * The last name of the driver
     */
    lastName?: string;
    /**
     * The organisation wide unique alias of the driver. Defaults to `[First character of the 'First name'].['Last name']`
     */
    alias?: string;
    /**
     * The driver's email
     */
    email?: string;
    /**
     * The driver's mobile phone number
     */
    mobileNumber?: string;
    /**
     * The driver's PIN code
     */
    pin?: string;
    /**
     * The driver's hours of service
     */
    hoursOfService?: string;
    /**
     * The driver's Terminal name
     */
    terminal?: string;
    /**
     * The driver's external identifier
     */
    driverExternalId?: string;
    /**
     * The unique gids of the groups the driver should belong to. The groups should already exist.
     */
    groupIds?: Array<string>;
};

type DriverResponse = {
    /**
     * The number of results retrieved.
     */
    count?: number;
    /**
     * The index of the first entry to retrieve.
     */
    offset?: number;
    /**
     * The total number of drivers retrieved by the query.
     */
    total?: number;
    drivers?: Array<Driver>;
};

/**
 * Duty status change
 */
type DutyStatus = {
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

type DutyStatusResponse = {
    /**
     * The number of results retrieved.
     */
    count: number;
    /**
     * List of duty status changes
     */
    statuses?: Array<DutyStatus>;
};

type ErrorModel = {
    code: number;
    message: string;
};

type Fleet = {
    readonly id?: string;
    name: string;
};

type FleetResponse = {
    /**
     * The number of results retrieved.
     */
    count: number;
    /**
     * The index of the first entry to retrieve.
     */
    offset: number;
    /**
     * The total number of fleets retrieved by the query.
     */
    total: number;
    fleets?: Array<Fleet>;
};

type Geofence = {
    /**
     * Unique identifier of the Geofence.
     */
    readonly id?: string;
    /**
     * The name of the Geofence.
     */
    name: string;
    /**
     * Type of the geofence. Acceptable values are: DEPOT, CUSTOMER, SUPPLIER. Defaults to CUSTOMER.
     */
    types?: Array<string>;
    /**
     * The Geofence shape is defined as in the Well-Known Text(WKT) format. SRID:4326 spatial referencing system is used.
     */
    shape: string;
};

type GeofenceEvent = {
    /**
     * Vehicle unique identifier.
     */
    vehicleId?: string;
    /**
     * Geofence unique identifier.
     */
    geofenceId?: string;
    /**
     * Time when entry/exit event has actually occurred.
     */
    entryTime?: string;
    /**
     * Time when entry/exit event has actually occurred.
     */
    exitTime?: string;
    /**
     * Odometer reading when entry event has actually occurred.
     */
    entryOdometer?: number;
    /**
     * Odometer reading when exit event has actually occurred.
     */
    exitOdometer?: number;
    /**
     * Geofence event type.
     */
    eventType?: 'ENTRY' | 'EXIT';
};

type GeofenceEventTransaction = {
    /**
     * Unique identifier for the Geofence event transaction.
     */
    readonly id?: string;
    /**
     * Time of the operation. All timestamps are in UTC.
     */
    timestamp?: string;
    geofenceEvent?: GeofenceEvent;
};

type GeofenceEventTransactionResponse = {
    /**
     * The number of results.
     */
    count: number;
    transactions?: Array<GeofenceEventTransaction>;
};

type GeofenceResponse = {
    /**
     * The number of results retrieved.
     */
    count: number;
    /**
     * The index of the first entry to retrieve.
     */
    offset: number;
    /**
     * The total number of geofences retrieved by the query.
     */
    total: number;
    geofences?: Array<Geofence>;
};

/**
 * Contains GPS fix data
 */
type GpsFix = {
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

type GroupData = {
    groupIds?: Array<string>;
};

type GroupResponse = {
    /**
     * The number of results retrieved.
     */
    count: number;
    /**
     * The index of the first entry to retrieve.
     */
    offset: number;
    /**
     * The total number of groups retrieved by the query.
     */
    total: number;
    groups?: Array<Group>;
};

/**
 * Hours of service for the driver
 */
type HoursOfService = {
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

type HoursOfServiceResponse = {
    /**
     * The number of results.
     */
    count: number;
    /**
     * The index of the first entry to retrieve.
     */
    offset: number;
    /**
     * The total number of HOS entries retrieved by the query.
     */
    total: number;
    hosEntries?: Array<HoursOfService>;
};

/**
 * Hours of service for the driver
 */
type HoursOfServiceSummary = {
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

type HoursOfServiceSummaryResponse = {
    hosEntries?: Array<HoursOfServiceSummary>;
};

/**
 * Hours of service for the driver
 */
type HoursOfServiceViolation = {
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

type HoursOfServiceViolationResponse = {
    hosViolationEntries?: Array<HoursOfServiceViolation>;
};

type Input = {
    /**
     * The number of input
     */
    number?: number;
    /**
     * The name of input
     */
    name?: string;
    /**
     * The value of input
     */
    value?: 'ON' | 'OFF';
};

type MessageAddress = {
    /**
     * Sender/recipient unique identifier. Required for recipient and ignored for sender.
     */
    id: string;
    /**
     * Type of the entity.
     */
    addressType: 'VEHICLE' | 'API';
    /**
     * Sender/recipient alias. For recipient: it should be either empty or match display name of the vehicle. For sender: this field is required.
     */
    alias?: string;
};

type Message = {
    /**
     * Unique identifier of the message.
     */
    readonly id?: string;
    recipient?: MessageAddress;
    sender?: MessageAddress;
    /**
     * Body of the message.
     */
    body?: string;
    /**
     * Message status.
     */
    status?: 'SENT' | 'CREATED' | 'READ' | 'RECEIVED';
    /**
     * Time when the message has actually been sent.
     */
    timestamp?: number;
};

type PushDriverDutyStatusRequest = {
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

type RadialGeofence = {
    /**
     * The name of the Geofence.
     */
    name: string;
    /**
     * The latitude of the centre of the Geofence. Defaults to 0.0 for empty input.
     */
    latitude: number;
    /**
     * The longitude of the centre of the Geofence. Defaults to 0.0 for empty input.
     */
    longitude: number;
    /**
     * The radius in meters of the Geofence.
     */
    size: number;
    /**
     * Type of the geofence. Acceptable values are: DEPOT, CUSTOMER, SUPPLIER. Defaults to CUSTOMER.
     */
    types?: Array<string>;
};

/**
 * Captures the status for a push of a single event
 */
type SetDriverDutyStatusEventStatus = {
    /**
     * Status of the event
     */
    status?: string;
    /**
     * Detail about the status of the event
     */
    detail?: string;
};

/**
 * Captures the result for a push of a single duty status
 */
type SetDriverDutyStatusEventResult = {
    event?: DutyStatus;
    status?: SetDriverDutyStatusEventStatus;
};

/**
 * Captures the result for a batch of pushed events
 */
type SetDriverDutyStatusesBatchResponse = {
    /**
     * Identifier for the batch
     */
    batchId?: number;
    /**
     * List of errors associated with the overall batch
     */
    batchErrors?: Array<ErrorModel>;
    /**
     * List of results for events
     */
    events?: Array<SetDriverDutyStatusEventResult>;
};

type SetDutyStatusResponse = {
    event?: DutyStatus;
    /**
     * Errors
     */
    errors?: Array<ErrorModel>;
};

type SubmitShippingDocumentNumberRequest = {
    /**
     * Driver GID or alias
     */
    driverId: string;
    /**
     * Shipping document number. Must be 40 characters or less, and must not contain '&' character
     */
    shippingDocumentNumber: string;
    /**
     * Timestamp for start time. In UTC.
     */
    startTime?: string;
    annotation?: string;
};

type Terminal = {
    /**
     * The unique id of the terminal
     */
    id?: string;
    /**
     * Terminal name
     */
    name?: string;
    /**
     * Terminal timezone
     */
    timezone?: string;
    /**
     * The active status
     */
    active?: boolean;
    isDefault?: boolean;
    usDotNumber?: string;
    carrierName?: string;
};

type TerminalResponse = {
    terminals?: Array<Terminal>;
};

/**
 * List of trailer names that are connected
 */
type TrailerList = {
    trailerName?: Array<string>;
};

type UpdateDriverInput = {
    /**
     * The unique id of the driver
     */
    id?: string;
    /**
     * The first name of the driver
     */
    firstName: string;
    /**
     * The last name of the driver
     */
    lastName: string;
    /**
     * The organisation wide unique alias of the driver. Defaults to `[First character of the 'First name'].['Last name']`
     */
    alias?: string;
    /**
     * The driver's email
     */
    email?: string;
    /**
     * The driver's mobile phone number
     */
    mobileNumber?: string;
    /**
     * The driver's PIN code
     */
    pin?: string;
    /**
     * The driver's hours of service
     */
    hoursOfService?: string;
    /**
     * The driver's Terminal name
     */
    terminal?: string;
    /**
     * The driver's external identifier
     */
    driverExternalId?: string;
    /**
     * The unique gids of the groups the driver should belong to. The groups should already exist.
     */
    groupIds?: Array<string>;
};

type Vehicle = {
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

type VehicleCurrentState = {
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

type VehicleCurrentStateSearchResult = {
    /**
     * Count of the total results available based on the search parameters
     */
    totalResultCount?: number;
    /**
     * Contains a list of vehicleCurrentState
     */
    results?: Array<VehicleCurrentState>;
};

type VehicleResponse = {
    /**
     * The number of results retrieved.
     */
    count: number;
    /**
     * The index of the first entry to retrieve.
     */
    offset: number;
    /**
     * The total number of vehicles retrieved by the query.
     */
    total: number;
    vehicles?: Array<Vehicle>;
};

/**
 * Id is a required field to identify the vehicle. Vehicle ID is read-only. See each field for restrictions. To change the fleets a vehicle belongs to use the fleets API.
 */
type VehicleUpdate = {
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

declare class DriverService {
    /**
     * Allows you to retrieve the full list of drivers or search for a driver
     * @returns DriverResponse List of drivers
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static getDrivers({ searchString, limit, offset, driverExternalId, }: {
        /**
         * Allows you to Search a driver by First Name or Last Name or Alias
         */
        searchString?: string;
        /**
         * Number of results to retrieve
         */
        limit?: number;
        /**
         * The index of the first entry to retrieve.
         */
        offset?: number;
        /**
         * Allows you to get a driver by driverExternalId.
         */
        driverExternalId?: string;
    }): CancelablePromise<DriverResponse | ErrorModel>;
    /**
     * Use this endpoint to create drivers. A driver should have at least one fleet and one license. The first name, last name, alias, license number, jurisdiction and the license expiration date are mandatory fields.
     * @returns ErrorModel Error occurred
     * @returns Driver Driver created successfully
     * @throws ApiError
     */
    static addDriver({ body, }: {
        /**
         * The Driver object to be created
         */
        body: Driver;
    }): CancelablePromise<ErrorModel | Driver>;
    /**
     * Allows you to update a driver
     * Should not use this api to deactivate/reactivate a Driver. Please use DELETE method to deactivate and PATCH /drivers/{id}/reactivation to reactivate a driver
     * @returns ErrorModel Error occurred
     * @returns Driver Driver updated successfully
     * @throws ApiError
     */
    static updateDriver({ body, }: {
        /**
         * The Driver object to update
         */
        body: UpdateDriverInput;
    }): CancelablePromise<ErrorModel | Driver>;
    /**
     * UseBy default this method return active driver only. If you want to receive an inactive driver, use queryParam: active=false
     * @returns Driver The driver object
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static getDriverById({ id, active, }: {
        /**
         * The identifier of the driver to get
         */
        id: string;
        /**
         * Return active driver if active=true, otherwise return inactive driver (if any). By default active=true
         */
        active?: boolean;
    }): CancelablePromise<Driver | ErrorModel>;
    /**
     * Use this endpoint to remove a driver (deactivate a driver)
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static deleteDriver({ id, }: {
        /**
         * The identifier of the driver to remove
         */
        id: string;
    }): CancelablePromise<ErrorModel>;
    /**
     * Allow to partial update a driver. This method does not support to set a property as null.
     * @returns Driver Driver update successfully
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static updateDriverPart({ id, body, }: {
        /**
         * The identifier of the driver to partial update
         */
        id: string;
        /**
         * The DriverPart object
         */
        body: DriverPart;
    }): CancelablePromise<Driver | ErrorModel>;
    /**
     * Allow to reactivate an inactive driver. Do nothing in case the given driver is active
     * @returns Driver Driver successfully reactive
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static reactivateDriver({ id, }: {
        /**
         * The identifier of the driver to reactivate
         */
        id: string;
    }): CancelablePromise<Driver | ErrorModel>;
    /**
     * Retrieves the duty status events for all drivers in an organisation for a given date. If timezone is not provided, then UTC standard time will be used.
     * @returns DutyStatusResponse Driver duty statuses
     * @throws ApiError
     */
    static getDriverDutyStatus({ date, timezone, }: {
        /**
         * Date for which data will be retrieved. Date must be in ISO 8601 format.
         */
        date: string;
        /**
         * Timezone for the date provided. i.e. America/Los_Angeles or Pacific/Auckland. (Default: Etc/UTC)
         */
        timezone?: string;
    }): CancelablePromise<DutyStatusResponse>;
    /**
     * Persist driver's duty status
     * @returns SetDutyStatusResponse Success
     * @throws ApiError
     */
    static pushDriverDutyStatus({ driverId, dutyStatus, location, note, dateTime, }: {
        /**
         * Driver UUID or Alias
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
    }): CancelablePromise<SetDutyStatusResponse>;
    /**
     * Persist a batch of driver's duty statuses (limited to 100). Returns a list of events, with a status indicating whether the push was successful for each
     * @returns SetDriverDutyStatusesBatchResponse Driver duty statuses
     * @throws ApiError
     */
    static pushDriverDutyStatusBatch({ pushDriverDutyStatusRequest, }: {
        /**
         * The request object for pushing a list of driver duty status.
         */
        pushDriverDutyStatusRequest: Array<PushDriverDutyStatusRequest>;
    }): CancelablePromise<SetDriverDutyStatusesBatchResponse>;
    /**
     * Use this endpoint to remove a driver from groups
     * @returns Driver Driver removed successfully from fleets
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static removeDriverFromGroups({ driverId, groupData, }: {
        /**
         * Driver UUID
         */
        driverId: string;
        /**
         * List of group gids
         */
        groupData: GroupData;
    }): CancelablePromise<Driver | ErrorModel>;
}

declare class FleetService {
    /**
     * Allows you to retrieve the full list of fleets
     * @returns FleetResponse List of fleets
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static getFleets({ limit, offset, }: {
        /**
         * Number of results to retrieve
         */
        limit?: number;
        /**
         * The index of the first entry to retrieve.
         */
        offset?: number;
    }): CancelablePromise<FleetResponse | ErrorModel>;
    /**
     * Allows you to create a fleet
     * @returns ErrorModel Error occurred
     * @returns Fleet Fleet created successfully
     * @throws ApiError
     */
    static addFleet({ body, }: {
        /**
         * The unique name for the fleet
         */
        body: Fleet;
    }): CancelablePromise<ErrorModel | Fleet>;
    /**
     * Allows you to retrieve a fleet
     * @returns Fleet The fleet object
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static getFleetById({ id, }: {
        /**
         * The identifier of the fleet to get
         */
        id: string;
    }): CancelablePromise<Fleet | ErrorModel>;
    /**
     * Allows you to update a fleet
     * @returns Fleet Fleet updated successfully
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static updateFleet({ id, body, }: {
        /**
         * The identifier of the fleet to get
         */
        id: string;
        /**
         * The fleet to update
         */
        body: Fleet;
    }): CancelablePromise<Fleet | ErrorModel>;
    /**
     * Allows you to remove a fleet
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static deleteFleet({ id, }: {
        /**
         * The identifier of the fleet to remove
         */
        id: string;
    }): CancelablePromise<ErrorModel>;
    /**
     * Allows you to retrieve all the vehicles in a fleet
     * @returns VehicleResponse List of vehicles
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static findVehiclesByFleetId({ id, limit, offset, }: {
        /**
         * The identifier of the fleet
         */
        id: string;
        /**
         * Number of results to retrieve
         */
        limit?: number;
        /**
         * The index of the first entry to retrieve.
         */
        offset?: number;
    }): CancelablePromise<VehicleResponse | ErrorModel>;
    /**
     * Allows you to add a vehicle to the fleet
     * @returns any Vehicle added successfully
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static addVehicleToFleet({ fleetId, vehicleId, }: {
        /**
         * The identifier of the fleet
         */
        fleetId: string;
        /**
         * The identifier of the vehicle
         */
        vehicleId: string;
    }): CancelablePromise<any | ErrorModel>;
    /**
     * Allows you to remove a vehicle from the fleet without deleting the actual vehicle.
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static removeVehicleFromFleet({ fleetId, vehicleId, }: {
        /**
         * The identifier of the fleet
         */
        fleetId: string;
        /**
         * The identifier of the vehicle
         */
        vehicleId: string;
    }): CancelablePromise<ErrorModel>;
}

declare class GeofenceService {
    /**
     * Create a new polygon Geofence. Geofences can be created to mark the boundaries of work sites or customer sites. The Geofence shape is defined as in the Well-Known Text(WKT) format. The WKT string passed is restricted to a PLOYGON type. SRID:4326 spatial referencing system needs to be used.
     *
     * The lat/long points are in order the polygon is to be drawn and the last point matches the first one to complete the polygon. An example WKT input which creates a POLYGON with the edges as lat/long:
     *
     * POLYGON((-119.75372314453125 37.998732918380334,-119.4049072265625 37.998732918380334,-119.4049072265625 37.68205422759398,-119.75372314453125 37.68205422759398,-119.75372314453125 37.998732918380334))
     * @returns Geofence Geofence has been successfully created. Retrieves the new Geofence along with generated unique identifier.
     * @throws ApiError
     */
    static createGeofence({ body, }: {
        /**
         * The Geofence to create.
         */
        body: Geofence;
    }): CancelablePromise<Geofence>;
    /**
     * Allows you to retrieve the list of Geofences that satisfy the criteria. If lat/long is provided, it will retrieve all Geofences which fall within the co-ordinates. It will also retrieve all Geofences for the organisation if no criteria is specified.
     * @returns GeofenceResponse List of Geofences that satisfy the criteria.
     * @throws ApiError
     */
    static getGeofences({ latitude, longitude, limit, offset, }: {
        /**
         * Latitude of the associated Geofence. Should be passed only along with longitude.
         */
        latitude?: number;
        /**
         * Longitude of the associated Geofence Should be passed only along with latitude.
         */
        longitude?: number;
        /**
         * Number of results to retrieve. Default is 20.
         */
        limit?: number;
        /**
         * The index of the first entry to retrieve. Default is 0.
         */
        offset?: number;
    }): CancelablePromise<GeofenceResponse>;
    /**
     * A utility endpoint to create a new Geofence with center point at 'latitude','longitude' of size 'size' in meters. This endpoint simplifies Geofence creation for clients which do not need complex shapes. An octagon shaped Geofence will be created in the system. This will retrieve the Geofence that is created.
     * @returns Geofence Geofence has been successfully created. Retrieves the new Geofence along with generated unique identifier.
     * @throws ApiError
     */
    static createRadialGeofence({ body, }: {
        /**
         * The Geofence to create.
         */
        body: RadialGeofence;
    }): CancelablePromise<Geofence>;
    /**
     * Allows you to retrieve the Geofence for the given id. This is useful to retrieve specific Geofences if the id is known.
     * @returns Geofence The Geofence object.
     * @throws ApiError
     */
    static getGeofenceById({ id, }: {
        /**
         * Geofence unique identifier
         */
        id: string;
    }): CancelablePromise<Geofence>;
    /**
     * Allows you to update a polygon Geofence.
     * @returns Geofence Geofence has been successfully updated. Retrieves the updated Geofence.
     * @throws ApiError
     */
    static updateGeofence({ id, body, }: {
        /**
         * Geofence unique identifier
         */
        id: string;
        /**
         * The Geofence to update.
         */
        body: Geofence;
    }): CancelablePromise<Geofence>;
    /**
     * Allows you to delete a Geofence.
     * @returns void
     * @throws ApiError
     */
    static deleteGeofence({ id, }: {
        /**
         * Geofence unique identifier
         */
        id: string;
    }): CancelablePromise<void>;
    /**
     * Allows you to retrieve an append only transaction log of Messages within the organization. An entry will be added to the transaction log whenever a new message is submitted with a ‘CREATE’ operation, and then any subsequent changes will be published as an UPDATE operation ‘UPDATE’. Typically status changes will be published as 'UPDATE' operations.
     *
     * This is an append only stream of changes the Message went through. Typically, these are useful for monitoring a particular resource for changes from an external system. For example, you might be interested in monitoring messages for your organisation or just the for a particular vehicle and could use this stream for that purpose. This stream contains data for only the last '7 days'. The 'startAfterId' is used as a cursor into the stream, to resume where you left off, simply provide the last transaction id that was processed and only data after that cursor will be returned. If you reach the tip of the stream, you can wait for a period of time, then re-submit the same ‘startAfterId’ to see if any new events have arrived. It is recommended that you wait for at least 1 second between API calls to the stream (a rate limit may apply). If no startAfterId is provided the stream starts returning data from the begining of the 7 day period.
     * @returns GeofenceEventTransactionResponse Retrieves the list of Geofence entry/exit events
     * @throws ApiError
     */
    static getGeofenceEventStream({ vehicleId, startAfterId, geofenceId, limit, }: {
        /**
         * The Unique Identifier of the vehicle. This can be extracted by calling the Vehicle API
         */
        vehicleId: string;
        /**
         * Record to start immediately after. If not specified, will start from the beginning.
         */
        startAfterId?: string;
        /**
         * Filter by geofence ID. If not specified, all geofences will be included.
         */
        geofenceId?: string;
        /**
         * Number of results to retrieve. Default is 1000.
         */
        limit?: number;
    }): CancelablePromise<GeofenceEventTransactionResponse>;
}

declare class GroupService {
    /**
     * Allows you to retrieve the full list of groups or search by name
     * @returns GroupResponse List of groups
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static getGroups({ limit, offset, }: {
        /**
         * Number of results to retrieve
         */
        limit?: number;
        /**
         * The index of the first entry to retrieve.
         */
        offset?: number;
    }): CancelablePromise<GroupResponse | ErrorModel>;
    /**
     * Allows you to create a group
     * @returns ErrorModel Error occurred
     * @returns Group Group created successfully
     * @throws ApiError
     */
    static addGroup({ body, }: {
        /**
         * The unique name for the group
         */
        body: Group;
    }): CancelablePromise<ErrorModel | Group>;
    /**
     * Allows you to retrieve a group
     * @returns Group The group object
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static getGroupById({ id, }: {
        /**
         * The identifier of the group to get
         */
        id: string;
    }): CancelablePromise<Group | ErrorModel>;
    /**
     * Allows you to update a group
     * @returns Group Group updated successfully
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static updateGroup({ id, body, }: {
        /**
         * The identifier of the group to get
         */
        id: string;
        /**
         * The group to update
         */
        body: Group;
    }): CancelablePromise<Group | ErrorModel>;
    /**
     * Allows you to remove a group
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static deleteGroup({ id, }: {
        /**
         * The identifier of the group to remove
         */
        id: string;
    }): CancelablePromise<ErrorModel>;
}

declare class HosService {
    /**
     * Retrieves the hours of service violations made by all drivers in the organisation for a given date. If timezone is not provided, then UTC standard time will be used.
     * @returns HoursOfServiceViolationResponse Hours of service violations
     * @throws ApiError
     */
    static getHosViolationsByDate({ date, timezone, }: {
        /**
         * Date for which data will be retrieved. Date must be in ISO 8601 format.
         */
        date: string;
        /**
         * Time zone for which data will be retrieved (with support for IANA TZDB zone IDs). Default: +0000 (UTC). Examples: +1300 (UTC+13), -1000 (UTC-10), America/Los_Angeles
         */
        timezone?: string;
    }): CancelablePromise<HoursOfServiceViolationResponse>;
    /**
     * Retrieves the hours of service summary for a driver. If the start and end date are not provided then the summary for the last 10 days till the current one will be retrieved. Maximum of 8 day data can be queried per call.
     * @returns HoursOfServiceSummaryResponse The hours of service
     * @throws ApiError
     */
    static getHosByDriverId({ id, start, end, }: {
        /**
         * The identifier of the driver to get
         */
        id: string;
        /**
         * The start date in UTC for which the HOS data is to be retrieved. If no value provided then defaults to '`TODAY` - 10 days'.
         */
        start?: string;
        /**
         * The end date in UTC for which the HOS data is to be retrieved. If no value provided then defaults to '`TODAY`'.
         */
        end?: string;
    }): CancelablePromise<HoursOfServiceSummaryResponse>;
    /**
     * Retrieves the hours of service for all drivers for the current date sorted by driver name.
     * @returns HoursOfServiceResponse List of HOS entries.
     * @throws ApiError
     */
    static getHosDriversHoursOfService({ id, limit, offset, }: {
        /**
         * Unique identifier of the driver.
         */
        id?: string;
        /**
         * Number of results to retrieve. Default is 200
         */
        limit?: number;
        /**
         * The index of the first entry to retrieve. Default is 0.
         */
        offset?: number;
    }): CancelablePromise<HoursOfServiceResponse>;
}

declare class MessageService {
    /**
     * Sends the message to the specified address. Message sending is asynchronous and the client can look up the message using the id to check the status.
     * @returns Message Retrieves the new message along with generated unique identifier.
     * @throws ApiError
     */
    static sendMessages({ body, }: {
        /**
         * The message to send.
         */
        body: Message;
    }): CancelablePromise<Message>;
    /**
     * Get message by unique identifier. This is useful to retrieve specific messages to check the status.
     * @returns Message Message associated with given unique identifier.
     * @throws ApiError
     */
    static getMessageById({ id, }: {
        /**
         * Message unique identifier.
         */
        id: string;
    }): CancelablePromise<Message>;
}

declare class ShippingdocumentnumberService {
    /**
     * Submit a Bill of Lading (Shipping Document Number)
     * @returns any Shipping Document Number has been successfully submitted.
     * @throws ApiError
     */
    static submitShippingDocumentNumber({ body, }: {
        /**
         * The request object for a Shipping Document Number.
         */
        body: SubmitShippingDocumentNumberRequest;
    }): CancelablePromise<any>;
}

declare class TerminalService {
    /**
     * Return all terminals object
     * @returns TerminalResponse The terminal object
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static getTerminals(): CancelablePromise<TerminalResponse | ErrorModel>;
}

declare class VehicleService {
    /**
     * Allows you to retrieve all the vehicles in a fleet
     * @returns VehicleResponse List of vehicles
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static findVehiclesByFleetId({ id, limit, offset, }: {
        /**
         * The identifier of the fleet
         */
        id: string;
        /**
         * Number of results to retrieve
         */
        limit?: number;
        /**
         * The index of the first entry to retrieve.
         */
        offset?: number;
    }): CancelablePromise<VehicleResponse | ErrorModel>;
    /**
     * Allows you to add a vehicle to the fleet
     * @returns any Vehicle added successfully
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static addVehicleToFleet({ fleetId, vehicleId, }: {
        /**
         * The identifier of the fleet
         */
        fleetId: string;
        /**
         * The identifier of the vehicle
         */
        vehicleId: string;
    }): CancelablePromise<any | ErrorModel>;
    /**
     * Allows you to remove a vehicle from the fleet without deleting the actual vehicle.
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static removeVehicleFromFleet({ fleetId, vehicleId, }: {
        /**
         * The identifier of the fleet
         */
        fleetId: string;
        /**
         * The identifier of the vehicle
         */
        vehicleId: string;
    }): CancelablePromise<ErrorModel>;
    /**
     * Allows you to retrieve the list of vehicles for given criteria. The full list is retrieved if criteria is not provided.
     * @returns VehicleResponse List of vehicles
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static findVehicles({ vin, name, registrationPlate, assetCode, limit, offset, includeActiveHubo, }: {
        /**
         * VIN of the vehicle to search by
         */
        vin?: string;
        /**
         * Name of the vehicle to search by
         */
        name?: string;
        /**
         * Registration Plate of the vehicle to search by
         */
        registrationPlate?: string;
        /**
         * Asset Code of the vehicle to search by
         */
        assetCode?: string;
        /**
         * Number of results to retrieve
         */
        limit?: number;
        /**
         * The index of the first entry to retrieve.
         */
        offset?: number;
        /**
         * Whether or not to include active hubo serial number into response. In case turned on, will not return machines without active hubo.
         */
        includeActiveHubo?: boolean;
    }): CancelablePromise<VehicleResponse | ErrorModel>;
    /**
     * Allows you to create a vehicle. There are a few mandatory fields such as the name, registration plate, make, axles and fleet name. The Manufacture Year must be in the format: YYYY.
     * @returns ErrorModel Error occurred
     * @returns Vehicle Vehicle created successfully
     * @throws ApiError
     */
    static addVehicle({ body, }: {
        /**
         * The vehicle object to be created
         */
        body: Vehicle;
    }): CancelablePromise<ErrorModel | Vehicle>;
    /**
     * Allows you to update a Vehicle
     * @returns Vehicle Vehicle updated successfully
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static updateVehicle({ body, }: {
        /**
         * The vehicle to update
         */
        body: VehicleUpdate;
    }): CancelablePromise<Vehicle | ErrorModel>;
    /**
     * Allows you to retrieve a vehicle by identifier
     * @returns Vehicle Vehicle updated successfully
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static getVehicleById({ id, includeActiveHubo, }: {
        /**
         * The identifier of the vehicle to get
         */
        id: string;
        /**
         * Whether or not to include active hubo serial number into response. In case turned on, will not return machines without active hubo.
         */
        includeActiveHubo?: boolean;
    }): CancelablePromise<Vehicle | ErrorModel>;
    /**
     * Allows you to remove a vehicle
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    static removeVehicle({ id, }: {
        /**
         * The identifier of the vehicle to remove
         */
        id: string;
    }): CancelablePromise<ErrorModel>;
    /**
     * Allows you to retrieve the vehicle current state. This endpoint retrieves the location, speed, distance readings, engine hours and enabled inputs.
     * List of vehicle states, that satisfy provided criteria
     * @returns VehicleCurrentStateSearchResult List of vehicle states, that satisfy provided criteria
     * @throws ApiError
     */
    static findCurrentState({ searchString, id, fleetId, orderBy, desc, firstResult, maxResult, distanceUnit, }: {
        /**
         * Fuzzy search on plate or display name
         */
        searchString?: string;
        /**
         * The unique id of vehicle
         */
        id?: string;
        /**
         * The unique id of fleet. Only vehicles which are part of this fleet will be retrieved.
         */
        fleetId?: string;
        /**
         * Field to sort by. Could be: DISPLAY_NAME, PLATE or UNIT_SERIAL_NUMBER. Default is DISPLAY_NAME.
         */
        orderBy?: string;
        /**
         * Descending order of entries
         */
        desc?: boolean;
        /**
         * Used to provide paging of result set
         */
        firstResult?: number;
        /**
         * Limit of entries to retrieve
         */
        maxResult?: number;
        /**
         * Unit used for distance measurements, either 'KM' or 'MI'
         */
        distanceUnit?: 'KM' | 'MI';
    }): CancelablePromise<VehicleCurrentStateSearchResult>;
}

type UsApi_ApiError = ApiError;
declare const UsApi_ApiError: typeof ApiError;
type UsApi_CancelError = CancelError;
declare const UsApi_CancelError: typeof CancelError;
type UsApi_CancelablePromise<T> = CancelablePromise<T>;
declare const UsApi_CancelablePromise: typeof CancelablePromise;
type UsApi_Coordinate = Coordinate;
type UsApi_Driver = Driver;
type UsApi_DriverLicence = DriverLicence;
type UsApi_DriverPart = DriverPart;
type UsApi_DriverResponse = DriverResponse;
type UsApi_DriverService = DriverService;
declare const UsApi_DriverService: typeof DriverService;
type UsApi_DutyStatus = DutyStatus;
type UsApi_DutyStatusResponse = DutyStatusResponse;
type UsApi_ErrorModel = ErrorModel;
type UsApi_Fleet = Fleet;
type UsApi_FleetResponse = FleetResponse;
type UsApi_FleetService = FleetService;
declare const UsApi_FleetService: typeof FleetService;
type UsApi_Geofence = Geofence;
type UsApi_GeofenceEvent = GeofenceEvent;
type UsApi_GeofenceEventTransaction = GeofenceEventTransaction;
type UsApi_GeofenceEventTransactionResponse = GeofenceEventTransactionResponse;
type UsApi_GeofenceResponse = GeofenceResponse;
type UsApi_GeofenceService = GeofenceService;
declare const UsApi_GeofenceService: typeof GeofenceService;
type UsApi_GpsFix = GpsFix;
type UsApi_Group = Group;
type UsApi_GroupData = GroupData;
type UsApi_GroupResponse = GroupResponse;
type UsApi_GroupService = GroupService;
declare const UsApi_GroupService: typeof GroupService;
type UsApi_HosService = HosService;
declare const UsApi_HosService: typeof HosService;
type UsApi_HoursOfService = HoursOfService;
type UsApi_HoursOfServiceResponse = HoursOfServiceResponse;
type UsApi_HoursOfServiceSummary = HoursOfServiceSummary;
type UsApi_HoursOfServiceSummaryResponse = HoursOfServiceSummaryResponse;
type UsApi_HoursOfServiceViolation = HoursOfServiceViolation;
type UsApi_HoursOfServiceViolationResponse = HoursOfServiceViolationResponse;
type UsApi_Input = Input;
type UsApi_Message = Message;
type UsApi_MessageAddress = MessageAddress;
type UsApi_MessageService = MessageService;
declare const UsApi_MessageService: typeof MessageService;
declare const UsApi_OpenAPI: typeof OpenAPI;
type UsApi_OpenAPIConfig = OpenAPIConfig;
type UsApi_PushDriverDutyStatusRequest = PushDriverDutyStatusRequest;
type UsApi_RadialGeofence = RadialGeofence;
type UsApi_SetDriverDutyStatusEventResult = SetDriverDutyStatusEventResult;
type UsApi_SetDriverDutyStatusEventStatus = SetDriverDutyStatusEventStatus;
type UsApi_SetDriverDutyStatusesBatchResponse = SetDriverDutyStatusesBatchResponse;
type UsApi_SetDutyStatusResponse = SetDutyStatusResponse;
type UsApi_ShippingdocumentnumberService = ShippingdocumentnumberService;
declare const UsApi_ShippingdocumentnumberService: typeof ShippingdocumentnumberService;
type UsApi_SubmitShippingDocumentNumberRequest = SubmitShippingDocumentNumberRequest;
type UsApi_Terminal = Terminal;
type UsApi_TerminalResponse = TerminalResponse;
type UsApi_TerminalService = TerminalService;
declare const UsApi_TerminalService: typeof TerminalService;
type UsApi_TrailerList = TrailerList;
type UsApi_UpdateDriverInput = UpdateDriverInput;
type UsApi_Vehicle = Vehicle;
type UsApi_VehicleCurrentState = VehicleCurrentState;
type UsApi_VehicleCurrentStateSearchResult = VehicleCurrentStateSearchResult;
type UsApi_VehicleResponse = VehicleResponse;
type UsApi_VehicleService = VehicleService;
declare const UsApi_VehicleService: typeof VehicleService;
type UsApi_VehicleUpdate = VehicleUpdate;
declare namespace UsApi {
  export { UsApi_ApiError as ApiError, UsApi_CancelError as CancelError, UsApi_CancelablePromise as CancelablePromise, type UsApi_Coordinate as Coordinate, type UsApi_Driver as Driver, type UsApi_DriverLicence as DriverLicence, type UsApi_DriverPart as DriverPart, type UsApi_DriverResponse as DriverResponse, UsApi_DriverService as DriverService, type UsApi_DutyStatus as DutyStatus, type UsApi_DutyStatusResponse as DutyStatusResponse, type UsApi_ErrorModel as ErrorModel, type UsApi_Fleet as Fleet, type UsApi_FleetResponse as FleetResponse, UsApi_FleetService as FleetService, type UsApi_Geofence as Geofence, type UsApi_GeofenceEvent as GeofenceEvent, type UsApi_GeofenceEventTransaction as GeofenceEventTransaction, type UsApi_GeofenceEventTransactionResponse as GeofenceEventTransactionResponse, type UsApi_GeofenceResponse as GeofenceResponse, UsApi_GeofenceService as GeofenceService, type UsApi_GpsFix as GpsFix, type UsApi_Group as Group, type UsApi_GroupData as GroupData, type UsApi_GroupResponse as GroupResponse, UsApi_GroupService as GroupService, UsApi_HosService as HosService, type UsApi_HoursOfService as HoursOfService, type UsApi_HoursOfServiceResponse as HoursOfServiceResponse, type UsApi_HoursOfServiceSummary as HoursOfServiceSummary, type UsApi_HoursOfServiceSummaryResponse as HoursOfServiceSummaryResponse, type UsApi_HoursOfServiceViolation as HoursOfServiceViolation, type UsApi_HoursOfServiceViolationResponse as HoursOfServiceViolationResponse, type UsApi_Input as Input, type UsApi_Message as Message, type UsApi_MessageAddress as MessageAddress, UsApi_MessageService as MessageService, UsApi_OpenAPI as OpenAPI, type UsApi_OpenAPIConfig as OpenAPIConfig, type UsApi_PushDriverDutyStatusRequest as PushDriverDutyStatusRequest, type UsApi_RadialGeofence as RadialGeofence, type UsApi_SetDriverDutyStatusEventResult as SetDriverDutyStatusEventResult, type UsApi_SetDriverDutyStatusEventStatus as SetDriverDutyStatusEventStatus, type UsApi_SetDriverDutyStatusesBatchResponse as SetDriverDutyStatusesBatchResponse, type UsApi_SetDutyStatusResponse as SetDutyStatusResponse, UsApi_ShippingdocumentnumberService as ShippingdocumentnumberService, type UsApi_SubmitShippingDocumentNumberRequest as SubmitShippingDocumentNumberRequest, type UsApi_Terminal as Terminal, type UsApi_TerminalResponse as TerminalResponse, UsApi_TerminalService as TerminalService, type UsApi_TrailerList as TrailerList, type UsApi_UpdateDriverInput as UpdateDriverInput, type UsApi_Vehicle as Vehicle, type UsApi_VehicleCurrentState as VehicleCurrentState, type UsApi_VehicleCurrentStateSearchResult as VehicleCurrentStateSearchResult, type UsApi_VehicleResponse as VehicleResponse, UsApi_VehicleService as VehicleService, type UsApi_VehicleUpdate as VehicleUpdate };
}

interface OpenAPIContext {
    readonly defaults: OpenAPIConfig$1;
    runWithConfig<T>(config: Partial<OpenAPIConfig$1>, fn: () => T): T;
}
declare const createOpenAPIContext: (openapi: OpenAPIConfig$1) => OpenAPIContext;

type RegionMap = {
    readonly nz: {
        readonly module: typeof NzApi;
        readonly context: ReturnType<typeof createOpenAPIContext>;
    };
    readonly us: {
        readonly module: typeof UsApi;
        readonly context: ReturnType<typeof createOpenAPIContext>;
    };
};
type ValueOrFactory<T> = T | (() => T | Promise<T>);
type ServiceKeys<T> = {
    [K in keyof T]: K extends `${string}Service` ? K : never;
}[keyof T];
type ExtractServices<T> = Pick<T, ServiceKeys<T>>;
declare const REGIONS: RegionMap;
type SupportedCountry = keyof typeof REGIONS;
type RegionModule<TCountry extends SupportedCountry> = (typeof REGIONS)[TCountry]['module'];
type HeadersInput = Record<string, string | number | boolean | undefined>;
interface EroadSdkOptions<TCountry extends SupportedCountry = SupportedCountry> {
    country: TCountry;
    apiKey: ValueOrFactory<string>;
    baseUrl?: string;
    /**
     * Additional headers that should be included with every request
     */
    defaultHeaders?: ValueOrFactory<HeadersInput>;
    /**
     * Enable cross-origin credential support if you are using the SDK in the browser
     */
    withCredentials?: boolean;
    /**
     * Underlying fetch credential mode. Defaults to `include` (recommended by Swagger definition)
     */
    credentials?: OpenAPIConfig$1['CREDENTIALS'];
}
interface EroadSdk<TCountry extends SupportedCountry> {
    /** The region that this SDK instance talks to */
    readonly country: TCountry;
    /** Auto-configured, ready to call service layer */
    readonly services: ExtractServices<RegionModule<TCountry>>;
    /** The base URL that the client is currently pointing to */
    readonly baseUrl: string;
}
declare function createEroadSdk<TCountry extends SupportedCountry>(options: EroadSdkOptions<TCountry>): EroadSdk<TCountry>;

export { type EroadSdk, type EroadSdkOptions, NzApi as NewZealandApi, type SupportedCountry, UsApi as UsaApi, createEroadSdk };
