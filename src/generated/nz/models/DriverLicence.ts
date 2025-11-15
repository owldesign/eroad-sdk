/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

export type DriverLicence = {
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

