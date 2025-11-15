"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  NewZealandApi: () => nz_exports,
  UsaApi: () => na_exports,
  createEroadSdk: () => createEroadSdk
});
module.exports = __toCommonJS(index_exports);

// src/generated/nz/index.ts
var nz_exports = {};
__export(nz_exports, {
  ApiError: () => ApiError,
  CancelError: () => CancelError,
  CancelablePromise: () => CancelablePromise,
  DriverService: () => DriverService,
  FleetService: () => FleetService,
  GeofenceService: () => GeofenceService,
  GroupService: () => GroupService,
  MessageService: () => MessageService,
  OpenAPI: () => OpenAPI,
  ShippingdocumentnumberService: () => ShippingdocumentnumberService,
  TerminalService: () => TerminalService,
  VehicleService: () => VehicleService
});

// src/generated/nz/core/ApiError.ts
var ApiError = class extends Error {
  constructor(request3, response, message) {
    super(message);
    this.name = "ApiError";
    this.url = response.url;
    this.status = response.status;
    this.statusText = response.statusText;
    this.body = response.body;
    this.request = request3;
  }
};

// src/generated/nz/core/CancelablePromise.ts
var CancelError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "CancelError";
  }
  get isCancelled() {
    return true;
  }
};
var CancelablePromise = class {
  #isResolved;
  #isRejected;
  #isCancelled;
  #cancelHandlers;
  #promise;
  #resolve;
  #reject;
  constructor(executor) {
    this.#isResolved = false;
    this.#isRejected = false;
    this.#isCancelled = false;
    this.#cancelHandlers = [];
    this.#promise = new Promise((resolve3, reject) => {
      this.#resolve = resolve3;
      this.#reject = reject;
      const onResolve = (value) => {
        if (this.#isResolved || this.#isRejected || this.#isCancelled) {
          return;
        }
        this.#isResolved = true;
        this.#resolve?.(value);
      };
      const onReject = (reason) => {
        if (this.#isResolved || this.#isRejected || this.#isCancelled) {
          return;
        }
        this.#isRejected = true;
        this.#reject?.(reason);
      };
      const onCancel = (cancelHandler) => {
        if (this.#isResolved || this.#isRejected || this.#isCancelled) {
          return;
        }
        this.#cancelHandlers.push(cancelHandler);
      };
      Object.defineProperty(onCancel, "isResolved", {
        get: () => this.#isResolved
      });
      Object.defineProperty(onCancel, "isRejected", {
        get: () => this.#isRejected
      });
      Object.defineProperty(onCancel, "isCancelled", {
        get: () => this.#isCancelled
      });
      return executor(onResolve, onReject, onCancel);
    });
  }
  get [Symbol.toStringTag]() {
    return "Cancellable Promise";
  }
  then(onFulfilled, onRejected) {
    return this.#promise.then(onFulfilled, onRejected);
  }
  catch(onRejected) {
    return this.#promise.catch(onRejected);
  }
  finally(onFinally) {
    return this.#promise.finally(onFinally);
  }
  cancel() {
    if (this.#isResolved || this.#isRejected || this.#isCancelled) {
      return;
    }
    this.#isCancelled = true;
    if (this.#cancelHandlers.length) {
      try {
        for (const cancelHandler of this.#cancelHandlers) {
          cancelHandler();
        }
      } catch (error) {
        console.warn("Cancellation threw an error", error);
        return;
      }
    }
    this.#cancelHandlers.length = 0;
    this.#reject?.(new CancelError("Request aborted"));
  }
  get isCancelled() {
    return this.#isCancelled;
  }
};

// src/generated/nz/core/OpenAPI.ts
var OpenAPI = {
  BASE: "https://api.apac.eroad.com/v1",
  VERSION: "1.6.8",
  WITH_CREDENTIALS: false,
  CREDENTIALS: "include",
  TOKEN: void 0,
  USERNAME: void 0,
  PASSWORD: void 0,
  HEADERS: void 0,
  ENCODE_PATH: void 0
};

// src/generated/nz/core/request.ts
var isDefined = (value) => {
  return value !== void 0 && value !== null;
};
var isString = (value) => {
  return typeof value === "string";
};
var isStringWithValue = (value) => {
  return isString(value) && value !== "";
};
var isBlob = (value) => {
  return typeof value === "object" && typeof value.type === "string" && typeof value.stream === "function" && typeof value.arrayBuffer === "function" && typeof value.constructor === "function" && typeof value.constructor.name === "string" && /^(Blob|File)$/.test(value.constructor.name) && /^(Blob|File)$/.test(value[Symbol.toStringTag]);
};
var isFormData = (value) => {
  return value instanceof FormData;
};
var base64 = (str) => {
  try {
    return btoa(str);
  } catch (err) {
    return Buffer.from(str).toString("base64");
  }
};
var getQueryString = (params) => {
  const qs = [];
  const append = (key, value) => {
    qs.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`);
  };
  const process = (key, value) => {
    if (isDefined(value)) {
      if (Array.isArray(value)) {
        value.forEach((v) => {
          process(key, v);
        });
      } else if (typeof value === "object") {
        Object.entries(value).forEach(([k, v]) => {
          process(`${key}[${k}]`, v);
        });
      } else {
        append(key, value);
      }
    }
  };
  Object.entries(params).forEach(([key, value]) => {
    process(key, value);
  });
  if (qs.length > 0) {
    return `?${qs.join("&")}`;
  }
  return "";
};
var getUrl = (config, options) => {
  const encoder = config.ENCODE_PATH || encodeURI;
  const path = options.url.replace("{api-version}", config.VERSION).replace(/{(.*?)}/g, (substring, group) => {
    if (options.path?.hasOwnProperty(group)) {
      return encoder(String(options.path[group]));
    }
    return substring;
  });
  const url = `${config.BASE}${path}`;
  if (options.query) {
    return `${url}${getQueryString(options.query)}`;
  }
  return url;
};
var getFormData = (options) => {
  if (options.formData) {
    const formData = new FormData();
    const process = (key, value) => {
      if (isString(value) || isBlob(value)) {
        formData.append(key, value);
      } else {
        formData.append(key, JSON.stringify(value));
      }
    };
    Object.entries(options.formData).filter(([_, value]) => isDefined(value)).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach((v) => process(key, v));
      } else {
        process(key, value);
      }
    });
    return formData;
  }
  return void 0;
};
var resolve = async (options, resolver) => {
  if (typeof resolver === "function") {
    return resolver(options);
  }
  return resolver;
};
var getHeaders = async (config, options) => {
  const token = await resolve(options, config.TOKEN);
  const username = await resolve(options, config.USERNAME);
  const password = await resolve(options, config.PASSWORD);
  const additionalHeaders = await resolve(options, config.HEADERS);
  const headers = Object.entries({
    Accept: "application/json",
    ...additionalHeaders,
    ...options.headers
  }).filter(([_, value]) => isDefined(value)).reduce((headers2, [key, value]) => ({
    ...headers2,
    [key]: String(value)
  }), {});
  if (isStringWithValue(token)) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  if (isStringWithValue(username) && isStringWithValue(password)) {
    const credentials = base64(`${username}:${password}`);
    headers["Authorization"] = `Basic ${credentials}`;
  }
  if (options.body) {
    if (options.mediaType) {
      headers["Content-Type"] = options.mediaType;
    } else if (isBlob(options.body)) {
      headers["Content-Type"] = options.body.type || "application/octet-stream";
    } else if (isString(options.body)) {
      headers["Content-Type"] = "text/plain";
    } else if (!isFormData(options.body)) {
      headers["Content-Type"] = "application/json";
    }
  }
  return new Headers(headers);
};
var getRequestBody = (options) => {
  if (options.body !== void 0) {
    if (options.mediaType?.includes("/json")) {
      return JSON.stringify(options.body);
    } else if (isString(options.body) || isBlob(options.body) || isFormData(options.body)) {
      return options.body;
    } else {
      return JSON.stringify(options.body);
    }
  }
  return void 0;
};
var sendRequest = async (config, options, url, body, formData, headers, onCancel) => {
  const controller = new AbortController();
  const request3 = {
    headers,
    body: body ?? formData,
    method: options.method,
    signal: controller.signal
  };
  if (config.WITH_CREDENTIALS) {
    request3.credentials = config.CREDENTIALS;
  }
  onCancel(() => controller.abort());
  return await fetch(url, request3);
};
var getResponseHeader = (response, responseHeader) => {
  if (responseHeader) {
    const content = response.headers.get(responseHeader);
    if (isString(content)) {
      return content;
    }
  }
  return void 0;
};
var getResponseBody = async (response) => {
  if (response.status !== 204) {
    try {
      const contentType = response.headers.get("Content-Type");
      if (contentType) {
        const jsonTypes = ["application/json", "application/problem+json"];
        const isJSON = jsonTypes.some((type) => contentType.toLowerCase().startsWith(type));
        if (isJSON) {
          return await response.json();
        } else {
          return await response.text();
        }
      }
    } catch (error) {
      console.error(error);
    }
  }
  return void 0;
};
var catchErrorCodes = (options, result) => {
  const errors = {
    400: "Bad Request",
    401: "Unauthorized",
    403: "Forbidden",
    404: "Not Found",
    500: "Internal Server Error",
    502: "Bad Gateway",
    503: "Service Unavailable",
    ...options.errors
  };
  const error = errors[result.status];
  if (error) {
    throw new ApiError(options, result, error);
  }
  if (!result.ok) {
    const errorStatus = result.status ?? "unknown";
    const errorStatusText = result.statusText ?? "unknown";
    const errorBody = (() => {
      try {
        return JSON.stringify(result.body, null, 2);
      } catch (e) {
        return void 0;
      }
    })();
    throw new ApiError(
      options,
      result,
      `Generic Error: status: ${errorStatus}; status text: ${errorStatusText}; body: ${errorBody}`
    );
  }
};
var request = (config, options) => {
  return new CancelablePromise(async (resolve3, reject, onCancel) => {
    try {
      const url = getUrl(config, options);
      const formData = getFormData(options);
      const body = getRequestBody(options);
      const headers = await getHeaders(config, options);
      if (!onCancel.isCancelled) {
        const response = await sendRequest(config, options, url, body, formData, headers, onCancel);
        const responseBody = await getResponseBody(response);
        const responseHeader = getResponseHeader(response, options.responseHeader);
        const result = {
          url,
          ok: response.ok,
          status: response.status,
          statusText: response.statusText,
          body: responseHeader ?? responseBody
        };
        catchErrorCodes(options, result);
        resolve3(result.body);
      }
    } catch (error) {
      reject(error);
    }
  });
};

// src/generated/nz/services/DriverService.ts
var DriverService = class {
  /**
   * Allows you to retrieve the full list of drivers or search for a driver
   * @returns DriverResponse List of drivers
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static getDrivers({
    searchString,
    limit = 20,
    offset,
    driverExternalId
  }) {
    return request(OpenAPI, {
      method: "GET",
      url: "/drivers",
      query: {
        "searchString": searchString,
        "limit": limit,
        "offset": offset,
        "driverExternalId": driverExternalId
      }
    });
  }
  /**
   * Use this endpoint to create drivers. A driver should have at least one fleet and one license. The first name, last name, alias, license number, jurisdiction and the license expiration date are mandatory fields.
   * @returns ErrorModel Error occurred
   * @returns Driver Driver created successfully
   * @throws ApiError
   */
  static addDriver({
    body
  }) {
    return request(OpenAPI, {
      method: "POST",
      url: "/drivers",
      body,
      errors: {
        400: `01: First name, last name, alias fields are required.
                02: Driver should be in at least one fleet and have at least one license.
                03: Licence type, number, expiration and jurisdiction must be provided - alphanumeric values accepted. 04: License number is not unique.
                05: Driver alias is not unique.
                06: The license expiration is a mandatory field - format accepted YYYY-MM-DD.`,
        404: `04: Existing group must be provided. Please include the group id and name. This can be retrieved by calling the get fleets endpoint. `
      }
    });
  }
  /**
   * Allows you to update a driver
   * Should not use this api to deactivate/reactivate a Driver. Please use DELETE method to deactivate and PATCH /drivers/{id}/reactivation to reactivate a driver
   * @returns ErrorModel Error occurred
   * @returns Driver Driver updated successfully
   * @throws ApiError
   */
  static updateDriver({
    body
  }) {
    return request(OpenAPI, {
      method: "PUT",
      url: "/drivers",
      body,
      errors: {
        400: `01: First name, last name, alias fields are required.
                02: Driver should be in at least one fleet and have at least one license.
                03: Licence type, number, expiration and jurisdiction must be provided - alphanumeric values accepted. 04: License number is not unique.
                05: Driver alias is not unique.
                06: The license expiration is a mandatory field - format accepted YYYY-MM-DD.`,
        404: `04: Existing group must be provided. Please include the group id and name. This can be retrieved by calling the get fleets endpoint. `,
        500: `500: Internal error`
      }
    });
  }
  /**
   * By default this method return active driver only. If you want to receive an inactive driver, use queryParam: active=false
   * @returns Driver The driver object
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static getDriverById({
    id,
    active = true
  }) {
    return request(OpenAPI, {
      method: "GET",
      url: "/drivers/{id}",
      path: {
        "id": id
      },
      query: {
        "active": active
      },
      errors: {
        404: `01: Driver not found`
      }
    });
  }
  /**
   * Use this endpoint to remove a driver (deactivate a driver)
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static deleteDriver({
    id
  }) {
    return request(OpenAPI, {
      method: "DELETE",
      url: "/drivers/{id}",
      path: {
        "id": id
      },
      errors: {
        400: `Validation error`,
        404: `01: Driver not found.`
      }
    });
  }
  /**
   * Allow to partial update a driver. This method does not support to set property as null.
   * @returns Driver Driver update successfully
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static updateDriverPart({
    id,
    body
  }) {
    return request(OpenAPI, {
      method: "PATCH",
      url: "/drivers/{id}",
      path: {
        "id": id
      },
      body,
      errors: {
        400: `01: First name, last name, alias fields are required.
                02: Driver should be in at least one fleet and have at least one license.
                03: Licence type, number, expiration and jurisdiction must be provided - alphanumeric values accepted. 04: License number is not unique.
                05: Driver alias is not unique.
                06: The license expiration is a mandatory field - format accepted YYYY-MM-DD.`
      }
    });
  }
  /**
   * Allow to reactivate an inactive driver. Do nothing in case the given driver is active
   * @returns Driver Driver successfully reactive
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static reactivateDriver({
    id
  }) {
    return request(OpenAPI, {
      method: "PATCH",
      url: "/drivers/{id}/reactivation",
      path: {
        "id": id
      },
      errors: {
        400: `Validation error`,
        404: `01: Driver not found.`
      }
    });
  }
  /**
   * Use this endpoint to remove a driver from groups
   * @returns Driver Driver removed successfully from fleets
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static removeDriverFromGroups({
    driverId,
    groupData
  }) {
    return request(OpenAPI, {
      method: "DELETE",
      url: "/drivers/groups/{driverId}",
      path: {
        "driverId": driverId
      },
      body: groupData,
      errors: {
        400: `Validation error`,
        404: `Driver or fleet not found.`
      }
    });
  }
};

// src/generated/nz/services/FleetService.ts
var FleetService = class {
  /**
   * Allows you to retrieve the full list of fleets
   * @returns FleetResponse List of fleets
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static getFleets({
    limit = 20,
    offset
  }) {
    return request(OpenAPI, {
      method: "GET",
      url: "/fleets",
      query: {
        "limit": limit,
        "offset": offset
      }
    });
  }
  /**
   * Allows you to create a fleet
   * @returns ErrorModel Error occurred
   * @returns Fleet Fleet created successfully
   * @throws ApiError
   */
  static addFleet({
    body
  }) {
    return request(OpenAPI, {
      method: "POST",
      url: "/fleets",
      body,
      errors: {
        400: `Invalid fleet name`,
        409: `Duplicate fleet name`
      }
    });
  }
  /**
   * Allows you to retrieve a fleet
   * @returns Fleet The fleet object
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static getFleetById({
    id
  }) {
    return request(OpenAPI, {
      method: "GET",
      url: "/fleets/{id}",
      path: {
        "id": id
      },
      errors: {
        404: `Fleet not found`
      }
    });
  }
  /**
   * Allows you to update a fleet
   * @returns Fleet Fleet updated successfully
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static updateFleet({
    id,
    body
  }) {
    return request(OpenAPI, {
      method: "PUT",
      url: "/fleets/{id}",
      path: {
        "id": id
      },
      body,
      errors: {
        400: `Invalid fleet name`,
        404: `Fleet not found`,
        409: `Duplicate fleet name`
      }
    });
  }
  /**
   * Allows you to remove a fleet
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static deleteFleet({
    id
  }) {
    return request(OpenAPI, {
      method: "DELETE",
      url: "/fleets/{id}",
      path: {
        "id": id
      },
      errors: {
        400: `Validation error`,
        404: `Fleet not found`,
        409: `One or more of the vehicles/drivers in this fleet exist only in this fleet - please add them to another fleet before deleting this one.`
      }
    });
  }
  /**
   * Allows you to retrieve all the vehicles in a fleet
   * @returns VehicleResponse List of vehicles
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static findVehiclesByFleetId({
    id,
    limit = 20,
    offset
  }) {
    return request(OpenAPI, {
      method: "GET",
      url: "/fleets/{id}/vehicles",
      path: {
        "id": id
      },
      query: {
        "limit": limit,
        "offset": offset
      },
      errors: {
        404: `Fleet not found`
      }
    });
  }
  /**
   * Allows you to add a vehicle to the fleet
   * @returns any Vehicle added successfully
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static addVehicleToFleet({
    fleetId,
    vehicleId
  }) {
    return request(OpenAPI, {
      method: "POST",
      url: "/fleets/{fleetId}/vehicles/{vehicleId}",
      path: {
        "fleetId": fleetId,
        "vehicleId": vehicleId
      },
      errors: {
        404: `Vehicle or fleet not found`
      }
    });
  }
  /**
   * Allows you to remove a vehicle from the fleet without deleting the actual vehicle.
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static removeVehicleFromFleet({
    fleetId,
    vehicleId
  }) {
    return request(OpenAPI, {
      method: "DELETE",
      url: "/fleets/{fleetId}/vehicles/{vehicleId}",
      path: {
        "fleetId": fleetId,
        "vehicleId": vehicleId
      },
      errors: {
        400: `Validation error. Error code:
                 * 20: Vehicle cannot be removed from fleet because it has to be part of at least one fleet`,
        404: `Vehicle or fleet not found`
      }
    });
  }
};

// src/generated/nz/services/GeofenceService.ts
var GeofenceService = class {
  /**
   * Create a new polygon Geofence. Geofences can be created to mark the boundaries of work sites or customer sites. The Geofence shape is defined as in the Well-Known Text(WKT) format. The WKT string passed is restricted to a PLOYGON type. SRID:4326 spatial referencing system needs to be used.
   *
   * The lat/long points are in order the polygon is to be drawn and the last point matches the first one to complete the polygon. An example WKT input which creates a POLYGON with the edges as lat/long:
   *
   * POLYGON((-119.75372314453125 37.998732918380334,-119.4049072265625 37.998732918380334,-119.4049072265625 37.68205422759398,-119.75372314453125 37.68205422759398,-119.75372314453125 37.998732918380334))
   * @returns Geofence Geofence has been successfully created. Retrieves the new Geofence along with generated unique identifier.
   * @throws ApiError
   */
  static createGeofence({
    body
  }) {
    return request(OpenAPI, {
      method: "POST",
      url: "/geofences",
      body,
      errors: {
        400: `Validation errors. Error code:
                 * 0: Generic Error
                 * 1: Invalid geofence name
                 * 2: Invalid geofence shape
                 * 3: Invalid geofence types
                 * 4: Missing required parameters`,
        429: `Too many requests. Rate limits may apply.`,
        500: `Internal error has occurred.`
      }
    });
  }
  /**
   * Allows you to retrieve the list of Geofences that satisfy the criteria. If lat/long is provided, it will retrieve all Geofences which fall within the co-ordinates. It will also retrieve all Geofences for the organisation if no criteria is specified.
   * @returns GeofenceResponse List of Geofences that satisfy the criteria.
   * @throws ApiError
   */
  static getGeofences({
    latitude,
    longitude,
    limit = 20,
    offset
  }) {
    return request(OpenAPI, {
      method: "GET",
      url: "/geofences",
      query: {
        "latitude": latitude,
        "longitude": longitude,
        "limit": limit,
        "offset": offset
      },
      errors: {
        400: `Incorrect criteria`,
        429: `Too many requests. Rate limits may apply.`,
        500: `Internal error has occurred.`
      }
    });
  }
  /**
   * A utility endpoint to create a new Geofence with center point at 'latitude','longitude' of size 'size' in meters. This endpoint simplifies Geofence creation for clients which do not need complex shapes. An octagon shaped Geofence will be created in the system. This will retrieve the Geofence that is created.
   * @returns Geofence Geofence has been successfully created. Retrieves the new Geofence along with generated unique identifier.
   * @throws ApiError
   */
  static createRadialGeofence({
    body
  }) {
    return request(OpenAPI, {
      method: "POST",
      url: "/geofences/radial",
      body,
      errors: {
        400: `Validation errors. Error code:
                 * 0: Generic Error
                 * 1: Invalid geofence name
                 * 2: Invalid latitude, longitude or size
                 * 3: Invalid geofence types
                 * 4: Missing required parameters`,
        429: `Too many requests. Rate limits may apply.`,
        500: `Internal error has occurred.`
      }
    });
  }
  /**
   * Allows you to retrieve the Geofence for the given id. This is useful to retrieve specific Geofences if the id is known.
   * @returns Geofence The Geofence object.
   * @throws ApiError
   */
  static getGeofenceById({
    id
  }) {
    return request(OpenAPI, {
      method: "GET",
      url: "/geofences/{id}",
      path: {
        "id": id
      },
      errors: {
        404: `Geofence was not found.`,
        429: `Too many requests. Rate limits may apply.`,
        500: `Internal error has occurred.`
      }
    });
  }
  /**
   * Allows you to update a polygon Geofence.
   * @returns Geofence Geofence has been successfully updated. Retrieves the updated Geofence.
   * @throws ApiError
   */
  static updateGeofence({
    id,
    body
  }) {
    return request(OpenAPI, {
      method: "PUT",
      url: "/geofences/{id}",
      path: {
        "id": id
      },
      body,
      errors: {
        400: `Validation errors. Error code:
                 * 0: Generic Error
                 * 1: Invalid geofence name
                 * 2: Invalid geofence shape
                 * 3: Invalid geofence types
                 * 4: Missing required parameters`,
        404: `Geofence was not found.`,
        429: `Too many requests. Rate limits may apply.`,
        500: `Internal error has occurred.`
      }
    });
  }
  /**
   * Allows you to delete a Geofence.
   * @returns void
   * @throws ApiError
   */
  static deleteGeofence({
    id
  }) {
    return request(OpenAPI, {
      method: "DELETE",
      url: "/geofences/{id}",
      path: {
        "id": id
      },
      errors: {
        404: `Geofence was not found.`,
        429: `Too many requests. Rate limits may apply.`,
        500: `Internal error has occurred.`
      }
    });
  }
  /**
   * Allows you to retrieve an append only transaction log of Messages within the organization. An entry will be added to the transaction log whenever a new message is submitted with a ‘CREATE’ operation, and then any subsequent changes will be published as an UPDATE operation ‘UPDATE’. Typically status changes will be published as 'UPDATE' operations.
   *
   * This is an append only stream of changes the Message went through. Typically, these are useful for monitoring a particular resource for changes from an external system. For example, you might be interested in monitoring messages for your organisation or just the for a particular vehicle and could use this stream for that purpose. This stream contains data for only the last '7 days'. The 'startAfterId' is used as a cursor into the stream, to resume where you left off, simply provide the last transaction id that was processed and only data after that cursor will be returned. If you reach the tip of the stream, you can wait for a period of time, then re-submit the same ‘startAfterId’ to see if any new events have arrived. It is recommended that you wait for at least 1 second between API calls to the stream (a rate limit may apply). If no startAfterId is provided the stream starts returning data from the begining of the 7 day period.
   * @returns GeofenceEventTransactionResponse Retrieves the list of Geofence entry/exit events
   * @throws ApiError
   */
  static getGeofenceEventStream({
    vehicleId,
    startAfterId,
    geofenceId,
    limit = 1e3
  }) {
    return request(OpenAPI, {
      method: "GET",
      url: "/geofences/events/stream",
      query: {
        "startAfterId": startAfterId,
        "geofenceId": geofenceId,
        "vehicleId": vehicleId,
        "limit": limit
      },
      errors: {
        400: `Validation error.`,
        429: `Too many requests. Rate limits may apply.`,
        500: `Internal error has occurred.`
      }
    });
  }
};

// src/generated/nz/services/GroupService.ts
var GroupService = class {
  /**
   * Allows you to retrieve the full list of groups or search by name
   * @returns GroupResponse List of groups
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static getGroups({
    limit = 20,
    offset
  }) {
    return request(OpenAPI, {
      method: "GET",
      url: "/groups",
      query: {
        "limit": limit,
        "offset": offset
      }
    });
  }
  /**
   * Allows you to create a group
   * @returns ErrorModel Error occurred
   * @returns Group Group created successfully
   * @throws ApiError
   */
  static addGroup({
    body
  }) {
    return request(OpenAPI, {
      method: "POST",
      url: "/groups",
      body,
      errors: {
        400: `Invalid group name`,
        409: `Duplicate group name`
      }
    });
  }
  /**
   * Allows you to retrieve a group
   * @returns Group The group object
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static getGroupById({
    id
  }) {
    return request(OpenAPI, {
      method: "GET",
      url: "/groups/{id}",
      path: {
        "id": id
      },
      errors: {
        404: `Group not found`
      }
    });
  }
  /**
   * Allows you to update a group
   * @returns Group Group updated successfully
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static updateGroup({
    id,
    body
  }) {
    return request(OpenAPI, {
      method: "PUT",
      url: "/groups/{id}",
      path: {
        "id": id
      },
      body,
      errors: {
        400: `Invalid group name`,
        404: `Group not found`,
        409: `Duplicate group name`
      }
    });
  }
  /**
   * Allows you to remove a group
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static deleteGroup({
    id
  }) {
    return request(OpenAPI, {
      method: "DELETE",
      url: "/groups/{id}",
      path: {
        "id": id
      },
      errors: {
        400: `Validation error`,
        404: `Group not found`,
        409: `One or more of the vehicles/drivers in this group exist only in this group - please add them to another group before deleting this one.`
      }
    });
  }
};

// src/generated/nz/services/MessageService.ts
var MessageService = class {
  /**
   * Sends the message to the specified address. Message sending is asynchronous and the client can look up the message using the id to check the status.
   * @returns Message Retrieves the new message along with generated unique identifier.
   * @throws ApiError
   */
  static sendMessages({
    body
  }) {
    return request(OpenAPI, {
      method: "POST",
      url: "/messages",
      body,
      errors: {
        400: `Message contains invalid characters.`,
        404: `Recipient was not found.`,
        429: `Too many requests. Rate limits may apply.`,
        500: `Internal error has occurred.`
      }
    });
  }
  /**
   * Get message by unique identifier. This is useful to retrieve specific messages to check the status.
   * @returns Message Message associated with given unique identifier.
   * @throws ApiError
   */
  static getMessageById({
    id
  }) {
    return request(OpenAPI, {
      method: "GET",
      url: "/messages/{id}",
      path: {
        "id": id
      },
      errors: {
        404: `Message not found.`,
        429: `Too many requests. Rate limits may apply.`,
        500: `Internal error has occurred.`
      }
    });
  }
};

// src/generated/nz/services/ShippingdocumentnumberService.ts
var ShippingdocumentnumberService = class {
  /**
   * Submit a Bill of Lading (Shipping Document Number)
   * @returns any Shipping Document Number has been successfully submitted.
   * @throws ApiError
   */
  static submitShippingDocumentNumber({
    body
  }) {
    return request(OpenAPI, {
      method: "POST",
      url: "/shippingDocumentNumber",
      body,
      errors: {
        400: `Validation errors.`,
        429: `Too many requests. Rate limits may apply.`,
        500: `Internal error has occurred.`
      }
    });
  }
};

// src/generated/nz/services/TerminalService.ts
var TerminalService = class {
  /**
   * Return all terminals object
   * @returns TerminalResponse The terminal object
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static getTerminals() {
    return request(OpenAPI, {
      method: "GET",
      url: "/terminals"
    });
  }
};

// src/generated/nz/services/VehicleService.ts
var VehicleService = class {
  /**
   * Allows you to retrieve all the vehicles in a fleet
   * @returns VehicleResponse List of vehicles
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static findVehiclesByFleetId({
    id,
    limit = 20,
    offset
  }) {
    return request(OpenAPI, {
      method: "GET",
      url: "/fleets/{id}/vehicles",
      path: {
        "id": id
      },
      query: {
        "limit": limit,
        "offset": offset
      },
      errors: {
        404: `Fleet not found`
      }
    });
  }
  /**
   * Allows you to add a vehicle to the fleet
   * @returns any Vehicle added successfully
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static addVehicleToFleet({
    fleetId,
    vehicleId
  }) {
    return request(OpenAPI, {
      method: "POST",
      url: "/fleets/{fleetId}/vehicles/{vehicleId}",
      path: {
        "fleetId": fleetId,
        "vehicleId": vehicleId
      },
      errors: {
        404: `Vehicle or fleet not found`
      }
    });
  }
  /**
   * Allows you to remove a vehicle from the fleet without deleting the actual vehicle.
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static removeVehicleFromFleet({
    fleetId,
    vehicleId
  }) {
    return request(OpenAPI, {
      method: "DELETE",
      url: "/fleets/{fleetId}/vehicles/{vehicleId}",
      path: {
        "fleetId": fleetId,
        "vehicleId": vehicleId
      },
      errors: {
        400: `Validation error. Error code:
                 * 20: Vehicle cannot be removed from fleet because it has to be part of at least one fleet`,
        404: `Vehicle or fleet not found`
      }
    });
  }
  /**
   * Allows you to retrieve the list of vehicles for given criteria. The full list is retrieved if criteria is not provided.
   * @returns VehicleResponse List of vehicles
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static findVehicles({
    vin,
    name,
    registrationPlate,
    assetCode,
    limit = 20,
    offset,
    includeActiveHubo = false
  }) {
    return request(OpenAPI, {
      method: "GET",
      url: "/vehicles",
      query: {
        "vin": vin,
        "name": name,
        "registrationPlate": registrationPlate,
        "assetCode": assetCode,
        "limit": limit,
        "offset": offset,
        "includeActiveHubo": includeActiveHubo
      }
    });
  }
  /**
   * Allows you to create a vehicle. There are a few mandatory fields such as the name, registration plate, make, axles and fleet name. The Manufacture Year must be in the format: YYYY.
   * @returns ErrorModel Error occurred
   * @returns Vehicle Vehicle created successfully
   * @throws ApiError
   */
  static addVehicle({
    body
  }) {
    return request(OpenAPI, {
      method: "POST",
      url: "/vehicles",
      body,
      errors: {
        400: `Validation errors. Error code:
                 * 0: Generic Error
                 * 1: Invalid vehicleType. Allowed values are VEHICLE, TRAILER or ASSET
                 * 2: Missing mandatory field name, registrationPlate, make or axles for VEHICLE or TRAILER
                 * 3: Invalid field name or assetType for ASSET
                 * 4 Display name or Registration Plate already exists
                 * 5 Missing or invalid Fleets`
      }
    });
  }
  /**
   * Allows you to update a Vehicle
   * @returns Vehicle Vehicle updated successfully
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static updateVehicle({
    body
  }) {
    return request(OpenAPI, {
      method: "PUT",
      url: "/vehicles",
      body,
      errors: {
        400: `Validation errors. Error code:
                 * 0: Generic Error
                 * 1: Missing mandatory field id
                 * 2: Registration Plate already exists
                 * 3: ASSET cannot change its vehicle type
                 * 4: No vehicle found to update`,
        404: `Vehicle not found`
      }
    });
  }
  /**
   * Allows you to retrieve a vehicle by identifier
   * @returns Vehicle Vehicle updated successfully
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static getVehicleById({
    id,
    includeActiveHubo = false
  }) {
    return request(OpenAPI, {
      method: "GET",
      url: "/vehicles/{id}",
      path: {
        "id": id
      },
      query: {
        "includeActiveHubo": includeActiveHubo
      },
      errors: {
        404: `Vehicle not found`
      }
    });
  }
  /**
   * Allows you to remove a vehicle
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static removeVehicle({
    id
  }) {
    return request(OpenAPI, {
      method: "DELETE",
      url: "/vehicles/{id}",
      path: {
        "id": id
      },
      errors: {
        400: `Vehicle cannot be removed. Validation errors. Error code:
                 * 0: Generic Error
                 * 1: Ebox must be in life-cycle state RETIRED, DECOMMISSIONED or SLEEPING`,
        404: `Vehicle not found`
      }
    });
  }
  /**
   * Allows you to retrieve the vehicle current state. This endpoint retrieves the location, speed, distance readings, engine hours and enabled inputs.
   * List of vehicle states, that satisfy provided criteria
   * @returns VehicleCurrentStateSearchResult List of vehicle states, that satisfy provided criteria
   * @throws ApiError
   */
  static findCurrentState({
    searchString,
    id,
    fleetId,
    orderBy = "PLATE",
    desc = false,
    firstResult,
    maxResult = 200,
    distanceUnit = "KM"
  }) {
    return request(OpenAPI, {
      method: "GET",
      url: "/vehicleCurrentState",
      query: {
        "searchString": searchString,
        "id": id,
        "fleetId": fleetId,
        "orderBy": orderBy,
        "desc": desc,
        "firstResult": firstResult,
        "maxResult": maxResult,
        "distanceUnit": distanceUnit
      }
    });
  }
};

// src/generated/na/index.ts
var na_exports = {};
__export(na_exports, {
  ApiError: () => ApiError2,
  CancelError: () => CancelError2,
  CancelablePromise: () => CancelablePromise2,
  DriverService: () => DriverService2,
  FleetService: () => FleetService2,
  GeofenceService: () => GeofenceService2,
  GroupService: () => GroupService2,
  HosService: () => HosService,
  MessageService: () => MessageService2,
  OpenAPI: () => OpenAPI2,
  ShippingdocumentnumberService: () => ShippingdocumentnumberService2,
  TerminalService: () => TerminalService2,
  VehicleService: () => VehicleService2
});

// src/generated/na/core/ApiError.ts
var ApiError2 = class extends Error {
  constructor(request3, response, message) {
    super(message);
    this.name = "ApiError";
    this.url = response.url;
    this.status = response.status;
    this.statusText = response.statusText;
    this.body = response.body;
    this.request = request3;
  }
};

// src/generated/na/core/CancelablePromise.ts
var CancelError2 = class extends Error {
  constructor(message) {
    super(message);
    this.name = "CancelError";
  }
  get isCancelled() {
    return true;
  }
};
var CancelablePromise2 = class {
  #isResolved;
  #isRejected;
  #isCancelled;
  #cancelHandlers;
  #promise;
  #resolve;
  #reject;
  constructor(executor) {
    this.#isResolved = false;
    this.#isRejected = false;
    this.#isCancelled = false;
    this.#cancelHandlers = [];
    this.#promise = new Promise((resolve3, reject) => {
      this.#resolve = resolve3;
      this.#reject = reject;
      const onResolve = (value) => {
        if (this.#isResolved || this.#isRejected || this.#isCancelled) {
          return;
        }
        this.#isResolved = true;
        this.#resolve?.(value);
      };
      const onReject = (reason) => {
        if (this.#isResolved || this.#isRejected || this.#isCancelled) {
          return;
        }
        this.#isRejected = true;
        this.#reject?.(reason);
      };
      const onCancel = (cancelHandler) => {
        if (this.#isResolved || this.#isRejected || this.#isCancelled) {
          return;
        }
        this.#cancelHandlers.push(cancelHandler);
      };
      Object.defineProperty(onCancel, "isResolved", {
        get: () => this.#isResolved
      });
      Object.defineProperty(onCancel, "isRejected", {
        get: () => this.#isRejected
      });
      Object.defineProperty(onCancel, "isCancelled", {
        get: () => this.#isCancelled
      });
      return executor(onResolve, onReject, onCancel);
    });
  }
  get [Symbol.toStringTag]() {
    return "Cancellable Promise";
  }
  then(onFulfilled, onRejected) {
    return this.#promise.then(onFulfilled, onRejected);
  }
  catch(onRejected) {
    return this.#promise.catch(onRejected);
  }
  finally(onFinally) {
    return this.#promise.finally(onFinally);
  }
  cancel() {
    if (this.#isResolved || this.#isRejected || this.#isCancelled) {
      return;
    }
    this.#isCancelled = true;
    if (this.#cancelHandlers.length) {
      try {
        for (const cancelHandler of this.#cancelHandlers) {
          cancelHandler();
        }
      } catch (error) {
        console.warn("Cancellation threw an error", error);
        return;
      }
    }
    this.#cancelHandlers.length = 0;
    this.#reject?.(new CancelError2("Request aborted"));
  }
  get isCancelled() {
    return this.#isCancelled;
  }
};

// src/generated/na/core/OpenAPI.ts
var OpenAPI2 = {
  BASE: "https://api.na.eroad.com/v1",
  VERSION: "1.6.8",
  WITH_CREDENTIALS: false,
  CREDENTIALS: "include",
  TOKEN: void 0,
  USERNAME: void 0,
  PASSWORD: void 0,
  HEADERS: void 0,
  ENCODE_PATH: void 0
};

// src/generated/na/core/request.ts
var isDefined2 = (value) => {
  return value !== void 0 && value !== null;
};
var isString2 = (value) => {
  return typeof value === "string";
};
var isStringWithValue2 = (value) => {
  return isString2(value) && value !== "";
};
var isBlob2 = (value) => {
  return typeof value === "object" && typeof value.type === "string" && typeof value.stream === "function" && typeof value.arrayBuffer === "function" && typeof value.constructor === "function" && typeof value.constructor.name === "string" && /^(Blob|File)$/.test(value.constructor.name) && /^(Blob|File)$/.test(value[Symbol.toStringTag]);
};
var isFormData2 = (value) => {
  return value instanceof FormData;
};
var base642 = (str) => {
  try {
    return btoa(str);
  } catch (err) {
    return Buffer.from(str).toString("base64");
  }
};
var getQueryString2 = (params) => {
  const qs = [];
  const append = (key, value) => {
    qs.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`);
  };
  const process = (key, value) => {
    if (isDefined2(value)) {
      if (Array.isArray(value)) {
        value.forEach((v) => {
          process(key, v);
        });
      } else if (typeof value === "object") {
        Object.entries(value).forEach(([k, v]) => {
          process(`${key}[${k}]`, v);
        });
      } else {
        append(key, value);
      }
    }
  };
  Object.entries(params).forEach(([key, value]) => {
    process(key, value);
  });
  if (qs.length > 0) {
    return `?${qs.join("&")}`;
  }
  return "";
};
var getUrl2 = (config, options) => {
  const encoder = config.ENCODE_PATH || encodeURI;
  const path = options.url.replace("{api-version}", config.VERSION).replace(/{(.*?)}/g, (substring, group) => {
    if (options.path?.hasOwnProperty(group)) {
      return encoder(String(options.path[group]));
    }
    return substring;
  });
  const url = `${config.BASE}${path}`;
  if (options.query) {
    return `${url}${getQueryString2(options.query)}`;
  }
  return url;
};
var getFormData2 = (options) => {
  if (options.formData) {
    const formData = new FormData();
    const process = (key, value) => {
      if (isString2(value) || isBlob2(value)) {
        formData.append(key, value);
      } else {
        formData.append(key, JSON.stringify(value));
      }
    };
    Object.entries(options.formData).filter(([_, value]) => isDefined2(value)).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach((v) => process(key, v));
      } else {
        process(key, value);
      }
    });
    return formData;
  }
  return void 0;
};
var resolve2 = async (options, resolver) => {
  if (typeof resolver === "function") {
    return resolver(options);
  }
  return resolver;
};
var getHeaders2 = async (config, options) => {
  const token = await resolve2(options, config.TOKEN);
  const username = await resolve2(options, config.USERNAME);
  const password = await resolve2(options, config.PASSWORD);
  const additionalHeaders = await resolve2(options, config.HEADERS);
  const headers = Object.entries({
    Accept: "application/json",
    ...additionalHeaders,
    ...options.headers
  }).filter(([_, value]) => isDefined2(value)).reduce((headers2, [key, value]) => ({
    ...headers2,
    [key]: String(value)
  }), {});
  if (isStringWithValue2(token)) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  if (isStringWithValue2(username) && isStringWithValue2(password)) {
    const credentials = base642(`${username}:${password}`);
    headers["Authorization"] = `Basic ${credentials}`;
  }
  if (options.body) {
    if (options.mediaType) {
      headers["Content-Type"] = options.mediaType;
    } else if (isBlob2(options.body)) {
      headers["Content-Type"] = options.body.type || "application/octet-stream";
    } else if (isString2(options.body)) {
      headers["Content-Type"] = "text/plain";
    } else if (!isFormData2(options.body)) {
      headers["Content-Type"] = "application/json";
    }
  }
  return new Headers(headers);
};
var getRequestBody2 = (options) => {
  if (options.body !== void 0) {
    if (options.mediaType?.includes("/json")) {
      return JSON.stringify(options.body);
    } else if (isString2(options.body) || isBlob2(options.body) || isFormData2(options.body)) {
      return options.body;
    } else {
      return JSON.stringify(options.body);
    }
  }
  return void 0;
};
var sendRequest2 = async (config, options, url, body, formData, headers, onCancel) => {
  const controller = new AbortController();
  const request3 = {
    headers,
    body: body ?? formData,
    method: options.method,
    signal: controller.signal
  };
  if (config.WITH_CREDENTIALS) {
    request3.credentials = config.CREDENTIALS;
  }
  onCancel(() => controller.abort());
  return await fetch(url, request3);
};
var getResponseHeader2 = (response, responseHeader) => {
  if (responseHeader) {
    const content = response.headers.get(responseHeader);
    if (isString2(content)) {
      return content;
    }
  }
  return void 0;
};
var getResponseBody2 = async (response) => {
  if (response.status !== 204) {
    try {
      const contentType = response.headers.get("Content-Type");
      if (contentType) {
        const jsonTypes = ["application/json", "application/problem+json"];
        const isJSON = jsonTypes.some((type) => contentType.toLowerCase().startsWith(type));
        if (isJSON) {
          return await response.json();
        } else {
          return await response.text();
        }
      }
    } catch (error) {
      console.error(error);
    }
  }
  return void 0;
};
var catchErrorCodes2 = (options, result) => {
  const errors = {
    400: "Bad Request",
    401: "Unauthorized",
    403: "Forbidden",
    404: "Not Found",
    500: "Internal Server Error",
    502: "Bad Gateway",
    503: "Service Unavailable",
    ...options.errors
  };
  const error = errors[result.status];
  if (error) {
    throw new ApiError2(options, result, error);
  }
  if (!result.ok) {
    const errorStatus = result.status ?? "unknown";
    const errorStatusText = result.statusText ?? "unknown";
    const errorBody = (() => {
      try {
        return JSON.stringify(result.body, null, 2);
      } catch (e) {
        return void 0;
      }
    })();
    throw new ApiError2(
      options,
      result,
      `Generic Error: status: ${errorStatus}; status text: ${errorStatusText}; body: ${errorBody}`
    );
  }
};
var request2 = (config, options) => {
  return new CancelablePromise2(async (resolve3, reject, onCancel) => {
    try {
      const url = getUrl2(config, options);
      const formData = getFormData2(options);
      const body = getRequestBody2(options);
      const headers = await getHeaders2(config, options);
      if (!onCancel.isCancelled) {
        const response = await sendRequest2(config, options, url, body, formData, headers, onCancel);
        const responseBody = await getResponseBody2(response);
        const responseHeader = getResponseHeader2(response, options.responseHeader);
        const result = {
          url,
          ok: response.ok,
          status: response.status,
          statusText: response.statusText,
          body: responseHeader ?? responseBody
        };
        catchErrorCodes2(options, result);
        resolve3(result.body);
      }
    } catch (error) {
      reject(error);
    }
  });
};

// src/generated/na/services/DriverService.ts
var DriverService2 = class {
  /**
   * Allows you to retrieve the full list of drivers or search for a driver
   * @returns DriverResponse List of drivers
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static getDrivers({
    searchString,
    limit = 20,
    offset,
    driverExternalId
  }) {
    return request2(OpenAPI2, {
      method: "GET",
      url: "/drivers",
      query: {
        "searchString": searchString,
        "limit": limit,
        "offset": offset,
        "driverExternalId": driverExternalId
      }
    });
  }
  /**
   * Use this endpoint to create drivers. A driver should have at least one fleet and one license. The first name, last name, alias, license number, jurisdiction and the license expiration date are mandatory fields.
   * @returns ErrorModel Error occurred
   * @returns Driver Driver created successfully
   * @throws ApiError
   */
  static addDriver({
    body
  }) {
    return request2(OpenAPI2, {
      method: "POST",
      url: "/drivers",
      body,
      errors: {
        400: `01: First name, last name, alias fields are required.
                02: Driver should be in at least one fleet and have at least one license.
                03: Licence type, number, expiration and jurisdiction must be provided - alphanumeric values accepted. 04: License number is not unique.
                05: Driver alias is not unique.
                06: The license expiration is a mandatory field - format accepted YYYY-MM-DD.`,
        404: `04: Existing group must be provided. Please include the group id and name. This can be retrieved by calling the get fleets endpoint. `
      }
    });
  }
  /**
   * Allows you to update a driver
   * Should not use this api to deactivate/reactivate a Driver. Please use DELETE method to deactivate and PATCH /drivers/{id}/reactivation to reactivate a driver
   * @returns ErrorModel Error occurred
   * @returns Driver Driver updated successfully
   * @throws ApiError
   */
  static updateDriver({
    body
  }) {
    return request2(OpenAPI2, {
      method: "PUT",
      url: "/drivers",
      body,
      errors: {
        400: `01: First name, last name, alias fields are required.
                02: Driver should be in at least one fleet and have at least one license.
                03: Licence type, number, expiration and jurisdiction must be provided - alphanumeric values accepted. 04: License number is not unique.
                05: Driver alias is not unique.
                06: The license expiration is a mandatory field - format accepted YYYY-MM-DD.`,
        404: `04: Existing group must be provided. Please include the group id and name. This can be retrieved by calling the get fleets endpoint. `,
        500: `500: Internal error`
      }
    });
  }
  /**
   * UseBy default this method return active driver only. If you want to receive an inactive driver, use queryParam: active=false
   * @returns Driver The driver object
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static getDriverById({
    id,
    active = true
  }) {
    return request2(OpenAPI2, {
      method: "GET",
      url: "/drivers/{id}",
      path: {
        "id": id
      },
      query: {
        "active": active
      },
      errors: {
        404: `01: Driver not found`
      }
    });
  }
  /**
   * Use this endpoint to remove a driver (deactivate a driver)
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static deleteDriver({
    id
  }) {
    return request2(OpenAPI2, {
      method: "DELETE",
      url: "/drivers/{id}",
      path: {
        "id": id
      },
      errors: {
        400: `Validation error`,
        404: `01: Driver not found.`
      }
    });
  }
  /**
   * Allow to partial update a driver. This method does not support to set a property as null.
   * @returns Driver Driver update successfully
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static updateDriverPart({
    id,
    body
  }) {
    return request2(OpenAPI2, {
      method: "PATCH",
      url: "/drivers/{id}",
      path: {
        "id": id
      },
      body,
      errors: {
        400: `01: First name, last name, alias fields are required.
                02: Driver should be in at least one fleet and have at least one license.
                03: Licence type, number, expiration and jurisdiction must be provided - alphanumeric values accepted. 04: License number is not unique.
                05: Driver alias is not unique.
                06: The license expiration is a mandatory field - format accepted YYYY-MM-DD.`
      }
    });
  }
  /**
   * Allow to reactivate an inactive driver. Do nothing in case the given driver is active
   * @returns Driver Driver successfully reactive
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static reactivateDriver({
    id
  }) {
    return request2(OpenAPI2, {
      method: "PATCH",
      url: "/drivers/{id}/reactivation",
      path: {
        "id": id
      },
      errors: {
        400: `Validation error`,
        404: `01: Driver not found.`
      }
    });
  }
  /**
   * Retrieves the duty status events for all drivers in an organisation for a given date. If timezone is not provided, then UTC standard time will be used.
   * @returns DutyStatusResponse Driver duty statuses
   * @throws ApiError
   */
  static getDriverDutyStatus({
    date,
    timezone
  }) {
    return request2(OpenAPI2, {
      method: "GET",
      url: "/drivers/dutyStatus",
      query: {
        "date": date,
        "timezone": timezone
      },
      errors: {
        400: `Timezone error`
      }
    });
  }
  /**
   * Persist driver's duty status
   * @returns SetDutyStatusResponse Success
   * @throws ApiError
   */
  static pushDriverDutyStatus({
    driverId,
    dutyStatus,
    location,
    note,
    dateTime
  }) {
    return request2(OpenAPI2, {
      method: "POST",
      url: "/drivers/dutyStatus/{driverId}",
      path: {
        "driverId": driverId
      },
      query: {
        "dutyStatus": dutyStatus,
        "location": location,
        "note": note,
        "dateTime": dateTime
      },
      errors: {
        400: `Invalid request`,
        500: `Unexpected error. Error code:<ul> <li><b>99</b>: Unexpected error</li> </ul>`
      }
    });
  }
  /**
   * Persist a batch of driver's duty statuses (limited to 100). Returns a list of events, with a status indicating whether the push was successful for each
   * @returns SetDriverDutyStatusesBatchResponse Driver duty statuses
   * @throws ApiError
   */
  static pushDriverDutyStatusBatch({
    pushDriverDutyStatusRequest
  }) {
    return request2(OpenAPI2, {
      method: "POST",
      url: "/drivers/dutyStatus/batch",
      body: pushDriverDutyStatusRequest,
      errors: {
        400: `Invalid request`,
        500: `Unexpected error. Error code:<ul> <li><b>99</b>: Unexpected error</li> </ul>`
      }
    });
  }
  /**
   * Use this endpoint to remove a driver from groups
   * @returns Driver Driver removed successfully from fleets
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static removeDriverFromGroups({
    driverId,
    groupData
  }) {
    return request2(OpenAPI2, {
      method: "DELETE",
      url: "/drivers/groups/{driverId}",
      path: {
        "driverId": driverId
      },
      body: groupData,
      errors: {
        400: `Validation error`,
        404: `Driver or fleet not found.`
      }
    });
  }
};

// src/generated/na/services/FleetService.ts
var FleetService2 = class {
  /**
   * Allows you to retrieve the full list of fleets
   * @returns FleetResponse List of fleets
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static getFleets({
    limit = 20,
    offset
  }) {
    return request2(OpenAPI2, {
      method: "GET",
      url: "/fleets",
      query: {
        "limit": limit,
        "offset": offset
      }
    });
  }
  /**
   * Allows you to create a fleet
   * @returns ErrorModel Error occurred
   * @returns Fleet Fleet created successfully
   * @throws ApiError
   */
  static addFleet({
    body
  }) {
    return request2(OpenAPI2, {
      method: "POST",
      url: "/fleets",
      body,
      errors: {
        400: `Invalid fleet name`,
        409: `Duplicate fleet name`
      }
    });
  }
  /**
   * Allows you to retrieve a fleet
   * @returns Fleet The fleet object
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static getFleetById({
    id
  }) {
    return request2(OpenAPI2, {
      method: "GET",
      url: "/fleets/{id}",
      path: {
        "id": id
      },
      errors: {
        404: `Fleet not found`
      }
    });
  }
  /**
   * Allows you to update a fleet
   * @returns Fleet Fleet updated successfully
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static updateFleet({
    id,
    body
  }) {
    return request2(OpenAPI2, {
      method: "PUT",
      url: "/fleets/{id}",
      path: {
        "id": id
      },
      body,
      errors: {
        400: `Invalid fleet name`,
        404: `Fleet not found`,
        409: `Duplicate fleet name`
      }
    });
  }
  /**
   * Allows you to remove a fleet
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static deleteFleet({
    id
  }) {
    return request2(OpenAPI2, {
      method: "DELETE",
      url: "/fleets/{id}",
      path: {
        "id": id
      },
      errors: {
        400: `Validation error`,
        404: `Fleet not found`,
        409: `One or more of the vehicles/drivers in this fleet exist only in this fleet - please add them to another fleet before deleting this one.`
      }
    });
  }
  /**
   * Allows you to retrieve all the vehicles in a fleet
   * @returns VehicleResponse List of vehicles
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static findVehiclesByFleetId({
    id,
    limit = 20,
    offset
  }) {
    return request2(OpenAPI2, {
      method: "GET",
      url: "/fleets/{id}/vehicles",
      path: {
        "id": id
      },
      query: {
        "limit": limit,
        "offset": offset
      },
      errors: {
        404: `Fleet not found`
      }
    });
  }
  /**
   * Allows you to add a vehicle to the fleet
   * @returns any Vehicle added successfully
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static addVehicleToFleet({
    fleetId,
    vehicleId
  }) {
    return request2(OpenAPI2, {
      method: "POST",
      url: "/fleets/{fleetId}/vehicles/{vehicleId}",
      path: {
        "fleetId": fleetId,
        "vehicleId": vehicleId
      },
      errors: {
        404: `Vehicle or fleet not found`
      }
    });
  }
  /**
   * Allows you to remove a vehicle from the fleet without deleting the actual vehicle.
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static removeVehicleFromFleet({
    fleetId,
    vehicleId
  }) {
    return request2(OpenAPI2, {
      method: "DELETE",
      url: "/fleets/{fleetId}/vehicles/{vehicleId}",
      path: {
        "fleetId": fleetId,
        "vehicleId": vehicleId
      },
      errors: {
        400: `Validation error. Error code:
                 * 20: Vehicle cannot be removed from fleet because it has to be part of at least one fleet`,
        404: `Vehicle or fleet not found`
      }
    });
  }
};

// src/generated/na/services/GeofenceService.ts
var GeofenceService2 = class {
  /**
   * Create a new polygon Geofence. Geofences can be created to mark the boundaries of work sites or customer sites. The Geofence shape is defined as in the Well-Known Text(WKT) format. The WKT string passed is restricted to a PLOYGON type. SRID:4326 spatial referencing system needs to be used.
   *
   * The lat/long points are in order the polygon is to be drawn and the last point matches the first one to complete the polygon. An example WKT input which creates a POLYGON with the edges as lat/long:
   *
   * POLYGON((-119.75372314453125 37.998732918380334,-119.4049072265625 37.998732918380334,-119.4049072265625 37.68205422759398,-119.75372314453125 37.68205422759398,-119.75372314453125 37.998732918380334))
   * @returns Geofence Geofence has been successfully created. Retrieves the new Geofence along with generated unique identifier.
   * @throws ApiError
   */
  static createGeofence({
    body
  }) {
    return request2(OpenAPI2, {
      method: "POST",
      url: "/geofences",
      body,
      errors: {
        400: `Validation errors. Error code:
                 * 0: Generic Error
                 * 1: Invalid geofence name
                 * 2: Invalid geofence shape
                 * 3: Invalid geofence types
                 * 4: Missing required parameters`,
        429: `Too many requests. Rate limits may apply.`,
        500: `Internal error has occurred.`
      }
    });
  }
  /**
   * Allows you to retrieve the list of Geofences that satisfy the criteria. If lat/long is provided, it will retrieve all Geofences which fall within the co-ordinates. It will also retrieve all Geofences for the organisation if no criteria is specified.
   * @returns GeofenceResponse List of Geofences that satisfy the criteria.
   * @throws ApiError
   */
  static getGeofences({
    latitude,
    longitude,
    limit = 20,
    offset
  }) {
    return request2(OpenAPI2, {
      method: "GET",
      url: "/geofences",
      query: {
        "latitude": latitude,
        "longitude": longitude,
        "limit": limit,
        "offset": offset
      },
      errors: {
        400: `Incorrect criteria`,
        429: `Too many requests. Rate limits may apply.`,
        500: `Internal error has occurred.`
      }
    });
  }
  /**
   * A utility endpoint to create a new Geofence with center point at 'latitude','longitude' of size 'size' in meters. This endpoint simplifies Geofence creation for clients which do not need complex shapes. An octagon shaped Geofence will be created in the system. This will retrieve the Geofence that is created.
   * @returns Geofence Geofence has been successfully created. Retrieves the new Geofence along with generated unique identifier.
   * @throws ApiError
   */
  static createRadialGeofence({
    body
  }) {
    return request2(OpenAPI2, {
      method: "POST",
      url: "/geofences/radial",
      body,
      errors: {
        400: `Validation errors. Error code:
                 * 0: Generic Error
                 * 1: Invalid geofence name
                 * 2: Invalid latitude, longitude or size
                 * 3: Invalid geofence types
                 * 4: Missing required parameters`,
        429: `Too many requests. Rate limits may apply.`,
        500: `Internal error has occurred.`
      }
    });
  }
  /**
   * Allows you to retrieve the Geofence for the given id. This is useful to retrieve specific Geofences if the id is known.
   * @returns Geofence The Geofence object.
   * @throws ApiError
   */
  static getGeofenceById({
    id
  }) {
    return request2(OpenAPI2, {
      method: "GET",
      url: "/geofences/{id}",
      path: {
        "id": id
      },
      errors: {
        404: `Geofence was not found.`,
        429: `Too many requests. Rate limits may apply.`,
        500: `Internal error has occurred.`
      }
    });
  }
  /**
   * Allows you to update a polygon Geofence.
   * @returns Geofence Geofence has been successfully updated. Retrieves the updated Geofence.
   * @throws ApiError
   */
  static updateGeofence({
    id,
    body
  }) {
    return request2(OpenAPI2, {
      method: "PUT",
      url: "/geofences/{id}",
      path: {
        "id": id
      },
      body,
      errors: {
        400: `Validation errors. Error code:
                 * 0: Generic Error
                 * 1: Invalid geofence name
                 * 2: Invalid geofence shape
                 * 3: Invalid geofence types
                 * 4: Missing required parameters`,
        404: `Geofence was not found.`,
        429: `Too many requests. Rate limits may apply.`,
        500: `Internal error has occurred.`
      }
    });
  }
  /**
   * Allows you to delete a Geofence.
   * @returns void
   * @throws ApiError
   */
  static deleteGeofence({
    id
  }) {
    return request2(OpenAPI2, {
      method: "DELETE",
      url: "/geofences/{id}",
      path: {
        "id": id
      },
      errors: {
        404: `Geofence was not found.`,
        429: `Too many requests. Rate limits may apply.`,
        500: `Internal error has occurred.`
      }
    });
  }
  /**
   * Allows you to retrieve an append only transaction log of Messages within the organization. An entry will be added to the transaction log whenever a new message is submitted with a ‘CREATE’ operation, and then any subsequent changes will be published as an UPDATE operation ‘UPDATE’. Typically status changes will be published as 'UPDATE' operations.
   *
   * This is an append only stream of changes the Message went through. Typically, these are useful for monitoring a particular resource for changes from an external system. For example, you might be interested in monitoring messages for your organisation or just the for a particular vehicle and could use this stream for that purpose. This stream contains data for only the last '7 days'. The 'startAfterId' is used as a cursor into the stream, to resume where you left off, simply provide the last transaction id that was processed and only data after that cursor will be returned. If you reach the tip of the stream, you can wait for a period of time, then re-submit the same ‘startAfterId’ to see if any new events have arrived. It is recommended that you wait for at least 1 second between API calls to the stream (a rate limit may apply). If no startAfterId is provided the stream starts returning data from the begining of the 7 day period.
   * @returns GeofenceEventTransactionResponse Retrieves the list of Geofence entry/exit events
   * @throws ApiError
   */
  static getGeofenceEventStream({
    vehicleId,
    startAfterId,
    geofenceId,
    limit = 1e3
  }) {
    return request2(OpenAPI2, {
      method: "GET",
      url: "/geofences/events/stream",
      query: {
        "startAfterId": startAfterId,
        "geofenceId": geofenceId,
        "vehicleId": vehicleId,
        "limit": limit
      },
      errors: {
        400: `Validation error.`,
        429: `Too many requests. Rate limits may apply.`,
        500: `Internal error has occurred.`
      }
    });
  }
};

// src/generated/na/services/GroupService.ts
var GroupService2 = class {
  /**
   * Allows you to retrieve the full list of groups or search by name
   * @returns GroupResponse List of groups
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static getGroups({
    limit = 20,
    offset
  }) {
    return request2(OpenAPI2, {
      method: "GET",
      url: "/groups",
      query: {
        "limit": limit,
        "offset": offset
      }
    });
  }
  /**
   * Allows you to create a group
   * @returns ErrorModel Error occurred
   * @returns Group Group created successfully
   * @throws ApiError
   */
  static addGroup({
    body
  }) {
    return request2(OpenAPI2, {
      method: "POST",
      url: "/groups",
      body,
      errors: {
        400: `Invalid group name`,
        409: `Duplicate group name`
      }
    });
  }
  /**
   * Allows you to retrieve a group
   * @returns Group The group object
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static getGroupById({
    id
  }) {
    return request2(OpenAPI2, {
      method: "GET",
      url: "/groups/{id}",
      path: {
        "id": id
      },
      errors: {
        404: `Group not found`
      }
    });
  }
  /**
   * Allows you to update a group
   * @returns Group Group updated successfully
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static updateGroup({
    id,
    body
  }) {
    return request2(OpenAPI2, {
      method: "PUT",
      url: "/groups/{id}",
      path: {
        "id": id
      },
      body,
      errors: {
        400: `Invalid group name`,
        404: `Group not found`,
        409: `Duplicate group name`
      }
    });
  }
  /**
   * Allows you to remove a group
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static deleteGroup({
    id
  }) {
    return request2(OpenAPI2, {
      method: "DELETE",
      url: "/groups/{id}",
      path: {
        "id": id
      },
      errors: {
        400: `Validation error`,
        404: `Group not found`,
        409: `One or more of the vehicles/drivers in this group exist only in this group - please add them to another group before deleting this one.`
      }
    });
  }
};

// src/generated/na/services/HosService.ts
var HosService = class {
  /**
   * Retrieves the hours of service violations made by all drivers in the organisation for a given date. If timezone is not provided, then UTC standard time will be used.
   * @returns HoursOfServiceViolationResponse Hours of service violations
   * @throws ApiError
   */
  static getHosViolationsByDate({
    date,
    timezone
  }) {
    return request2(OpenAPI2, {
      method: "GET",
      url: "/hos/violations",
      query: {
        "date": date,
        "timezone": timezone
      },
      errors: {
        400: `Invalid request`,
        429: `Too many requests. Rate limits may apply.`
      }
    });
  }
  /**
   * Retrieves the hours of service summary for a driver. If the start and end date are not provided then the summary for the last 10 days till the current one will be retrieved. Maximum of 8 day data can be queried per call.
   * @returns HoursOfServiceSummaryResponse The hours of service
   * @throws ApiError
   */
  static getHosByDriverId({
    id,
    start,
    end
  }) {
    return request2(OpenAPI2, {
      method: "GET",
      url: "/hos/drivers/{id}/hoursOfServiceSummary",
      path: {
        "id": id
      },
      query: {
        "start": start,
        "end": end
      },
      errors: {
        404: `Driver not found`,
        429: `Too many requests. Rate limits may apply.`,
        500: `Error occurred`
      }
    });
  }
  /**
   * Retrieves the hours of service for all drivers for the current date sorted by driver name.
   * @returns HoursOfServiceResponse List of HOS entries.
   * @throws ApiError
   */
  static getHosDriversHoursOfService({
    id,
    limit = 200,
    offset
  }) {
    return request2(OpenAPI2, {
      method: "GET",
      url: "/hos/drivers/hoursOfService",
      query: {
        "id": id,
        "limit": limit,
        "offset": offset
      },
      errors: {
        429: `Too many requests. Rate limits may apply.`,
        500: `Internal error has occurred.`
      }
    });
  }
};

// src/generated/na/services/MessageService.ts
var MessageService2 = class {
  /**
   * Sends the message to the specified address. Message sending is asynchronous and the client can look up the message using the id to check the status.
   * @returns Message Retrieves the new message along with generated unique identifier.
   * @throws ApiError
   */
  static sendMessages({
    body
  }) {
    return request2(OpenAPI2, {
      method: "POST",
      url: "/messages",
      body,
      errors: {
        400: `Message contains invalid characters.`,
        404: `Recipient was not found.`,
        429: `Too many requests. Rate limits may apply.`,
        500: `Internal error has occurred.`
      }
    });
  }
  /**
   * Get message by unique identifier. This is useful to retrieve specific messages to check the status.
   * @returns Message Message associated with given unique identifier.
   * @throws ApiError
   */
  static getMessageById({
    id
  }) {
    return request2(OpenAPI2, {
      method: "GET",
      url: "/messages/{id}",
      path: {
        "id": id
      },
      errors: {
        404: `Message not found.`,
        429: `Too many requests. Rate limits may apply.`,
        500: `Internal error has occurred.`
      }
    });
  }
};

// src/generated/na/services/ShippingdocumentnumberService.ts
var ShippingdocumentnumberService2 = class {
  /**
   * Submit a Bill of Lading (Shipping Document Number)
   * @returns any Shipping Document Number has been successfully submitted.
   * @throws ApiError
   */
  static submitShippingDocumentNumber({
    body
  }) {
    return request2(OpenAPI2, {
      method: "POST",
      url: "/shippingDocumentNumber",
      body,
      errors: {
        400: `Validation errors.`,
        429: `Too many requests. Rate limits may apply.`,
        500: `Internal error has occurred.`
      }
    });
  }
};

// src/generated/na/services/TerminalService.ts
var TerminalService2 = class {
  /**
   * Return all terminals object
   * @returns TerminalResponse The terminal object
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static getTerminals() {
    return request2(OpenAPI2, {
      method: "GET",
      url: "/terminals"
    });
  }
};

// src/generated/na/services/VehicleService.ts
var VehicleService2 = class {
  /**
   * Allows you to retrieve all the vehicles in a fleet
   * @returns VehicleResponse List of vehicles
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static findVehiclesByFleetId({
    id,
    limit = 20,
    offset
  }) {
    return request2(OpenAPI2, {
      method: "GET",
      url: "/fleets/{id}/vehicles",
      path: {
        "id": id
      },
      query: {
        "limit": limit,
        "offset": offset
      },
      errors: {
        404: `Fleet not found`
      }
    });
  }
  /**
   * Allows you to add a vehicle to the fleet
   * @returns any Vehicle added successfully
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static addVehicleToFleet({
    fleetId,
    vehicleId
  }) {
    return request2(OpenAPI2, {
      method: "POST",
      url: "/fleets/{fleetId}/vehicles/{vehicleId}",
      path: {
        "fleetId": fleetId,
        "vehicleId": vehicleId
      },
      errors: {
        404: `Vehicle or fleet not found`
      }
    });
  }
  /**
   * Allows you to remove a vehicle from the fleet without deleting the actual vehicle.
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static removeVehicleFromFleet({
    fleetId,
    vehicleId
  }) {
    return request2(OpenAPI2, {
      method: "DELETE",
      url: "/fleets/{fleetId}/vehicles/{vehicleId}",
      path: {
        "fleetId": fleetId,
        "vehicleId": vehicleId
      },
      errors: {
        400: `Validation error. Error code:
                 * 20: Vehicle cannot be removed from fleet because it has to be part of at least one fleet`,
        404: `Vehicle or fleet not found`
      }
    });
  }
  /**
   * Allows you to retrieve the list of vehicles for given criteria. The full list is retrieved if criteria is not provided.
   * @returns VehicleResponse List of vehicles
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static findVehicles({
    vin,
    name,
    registrationPlate,
    assetCode,
    limit = 20,
    offset,
    includeActiveHubo = false
  }) {
    return request2(OpenAPI2, {
      method: "GET",
      url: "/vehicles",
      query: {
        "vin": vin,
        "name": name,
        "registrationPlate": registrationPlate,
        "assetCode": assetCode,
        "limit": limit,
        "offset": offset,
        "includeActiveHubo": includeActiveHubo
      }
    });
  }
  /**
   * Allows you to create a vehicle. There are a few mandatory fields such as the name, registration plate, make, axles and fleet name. The Manufacture Year must be in the format: YYYY.
   * @returns ErrorModel Error occurred
   * @returns Vehicle Vehicle created successfully
   * @throws ApiError
   */
  static addVehicle({
    body
  }) {
    return request2(OpenAPI2, {
      method: "POST",
      url: "/vehicles",
      body,
      errors: {
        400: `Validation errors. Error code:
                 * 0: Generic Error
                 * 1: Invalid vehicleType. Allowed values are VEHICLE, TRAILER or ASSET
                 * 2: Missing mandatory field name, registrationPlate, make or axles for VEHICLE or TRAILER
                 * 3: Invalid field name or assetType for ASSET
                 * 4 Display name or Registration Plate already exists
                 * 5 Missing or invalid Fleets`
      }
    });
  }
  /**
   * Allows you to update a Vehicle
   * @returns Vehicle Vehicle updated successfully
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static updateVehicle({
    body
  }) {
    return request2(OpenAPI2, {
      method: "PUT",
      url: "/vehicles",
      body,
      errors: {
        400: `Validation errors. Error code:
                 * 0: Generic Error
                 * 1: Missing mandatory field id
                 * 2: Registration Plate already exists
                 * 3: ASSET cannot change its vehicle type
                 * 4: No vehicle found to update`,
        404: `Vehicle not found`
      }
    });
  }
  /**
   * Allows you to retrieve a vehicle by identifier
   * @returns Vehicle Vehicle updated successfully
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static getVehicleById({
    id,
    includeActiveHubo = false
  }) {
    return request2(OpenAPI2, {
      method: "GET",
      url: "/vehicles/{id}",
      path: {
        "id": id
      },
      query: {
        "includeActiveHubo": includeActiveHubo
      },
      errors: {
        404: `Vehicle not found`
      }
    });
  }
  /**
   * Allows you to remove a vehicle
   * @returns ErrorModel Error occurred
   * @throws ApiError
   */
  static removeVehicle({
    id
  }) {
    return request2(OpenAPI2, {
      method: "DELETE",
      url: "/vehicles/{id}",
      path: {
        "id": id
      },
      errors: {
        400: `Vehicle cannot be removed. Validation errors. Error code:
                 * 0: Generic Error
                 * 1: Ebox must be in life-cycle state RETIRED, DECOMMISSIONED or SLEEPING`,
        404: `Vehicle not found`
      }
    });
  }
  /**
   * Allows you to retrieve the vehicle current state. This endpoint retrieves the location, speed, distance readings, engine hours and enabled inputs.
   * List of vehicle states, that satisfy provided criteria
   * @returns VehicleCurrentStateSearchResult List of vehicle states, that satisfy provided criteria
   * @throws ApiError
   */
  static findCurrentState({
    searchString,
    id,
    fleetId,
    orderBy = "PLATE",
    desc = false,
    firstResult,
    maxResult = 200,
    distanceUnit = "KM"
  }) {
    return request2(OpenAPI2, {
      method: "GET",
      url: "/vehicleCurrentState",
      query: {
        "searchString": searchString,
        "id": id,
        "fleetId": fleetId,
        "orderBy": orderBy,
        "desc": desc,
        "firstResult": firstResult,
        "maxResult": maxResult,
        "distanceUnit": distanceUnit
      }
    });
  }
};

// src/internal/openapiContext.ts
var import_node_async_hooks = require("async_hooks");
var CONFIG_KEYS = [
  "BASE",
  "VERSION",
  "WITH_CREDENTIALS",
  "CREDENTIALS",
  "TOKEN",
  "USERNAME",
  "PASSWORD",
  "HEADERS",
  "ENCODE_PATH"
];
var createOpenAPIContext = (openapi) => {
  const storage = new import_node_async_hooks.AsyncLocalStorage();
  const defaults = { ...openapi };
  for (const key of CONFIG_KEYS) {
    Object.defineProperty(openapi, key, {
      configurable: true,
      enumerable: true,
      get() {
        return storage.getStore()?.[key] ?? defaults[key];
      },
      set(value) {
        defaults[key] = value;
      }
    });
  }
  return {
    get defaults() {
      return { ...defaults };
    },
    runWithConfig(config, fn) {
      const merged = {
        ...defaults,
        ...config
      };
      return storage.run(merged, fn);
    }
  };
};

// src/index.ts
var REGIONS = {
  nz: {
    module: nz_exports,
    context: createOpenAPIContext(OpenAPI)
  },
  us: {
    module: na_exports,
    context: createOpenAPIContext(OpenAPI2)
  }
};
var API_KEY_HEADER = "ApiKey";
var ensureApiKey = (value) => {
  if (!value || typeof value !== "string") {
    throw new Error("An EROAD ApiKey header value is required to use the SDK.");
  }
  const trimmed = value.trim();
  if (!trimmed) {
    throw new Error("An EROAD ApiKey header value is required to use the SDK.");
  }
  return trimmed;
};
var normalizeHeaders = (headers) => {
  if (!headers) {
    return {};
  }
  return Object.entries(headers).reduce((acc, [key, value]) => {
    if (value === void 0) {
      return acc;
    }
    acc[key] = String(value);
    return acc;
  }, {});
};
var resolveValue = async (value) => {
  if (typeof value === "function") {
    return await value();
  }
  return value;
};
var createHeadersResolver = (apiKey, extras) => async () => {
  const resolvedKey = ensureApiKey(await resolveValue(apiKey));
  const merged = normalizeHeaders(extras ? await resolveValue(extras) : void 0);
  return {
    ...merged,
    [API_KEY_HEADER]: resolvedKey
  };
};
var createServiceWrappers = (module2, run) => {
  const entries = Object.entries(module2);
  const wrapped = {};
  for (const [key, value] of entries) {
    if (typeof value === "function" && key.endsWith("Service")) {
      wrapped[key] = new Proxy(value, {
        get(target, prop, receiver) {
          const original = Reflect.get(target, prop, receiver);
          if (typeof original !== "function") {
            return original;
          }
          return (...args) => run(() => original.apply(target, args));
        }
      });
    }
  }
  return wrapped;
};
function createEroadSdk(options) {
  const region = REGIONS[options.country];
  if (!region) {
    throw new Error(`Unsupported country: ${options.country}`);
  }
  const baseUrl = options.baseUrl ?? region.context.defaults.BASE;
  const headerResolver = createHeadersResolver(options.apiKey, options.defaultHeaders);
  const credentials = options.credentials ?? region.context.defaults.CREDENTIALS;
  const withCredentials = options.withCredentials ?? region.context.defaults.WITH_CREDENTIALS;
  const runWithConfig = (fn) => region.context.runWithConfig(
    {
      BASE: baseUrl,
      WITH_CREDENTIALS: withCredentials,
      CREDENTIALS: credentials,
      HEADERS: headerResolver
    },
    fn
  );
  const services = createServiceWrappers(region.module, runWithConfig);
  return {
    country: options.country,
    services,
    baseUrl
  };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  NewZealandApi,
  UsaApi,
  createEroadSdk
});
//# sourceMappingURL=index.cjs.map