/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ErrorModel } from '../models/ErrorModel';
import type { Group } from '../models/Group';
import type { GroupResponse } from '../models/GroupResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class GroupService {

    /**
     * Allows you to retrieve the full list of groups or search by name
     * @returns GroupResponse List of groups
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    public static getGroups({
        limit = 20,
        offset,
    }: {
        /**
         * Number of results to retrieve
         */
        limit?: number,
        /**
         * The index of the first entry to retrieve.
         */
        offset?: number,
    }): CancelablePromise<GroupResponse | ErrorModel> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/groups',
            query: {
                'limit': limit,
                'offset': offset,
            },
        });
    }

    /**
     * Allows you to create a group
     * @returns ErrorModel Error occurred
     * @returns Group Group created successfully
     * @throws ApiError
     */
    public static addGroup({
        body,
    }: {
        /**
         * The unique name for the group
         */
        body: Group,
    }): CancelablePromise<ErrorModel | Group> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/groups',
            body: body,
            errors: {
                400: `Invalid group name`,
                409: `Duplicate group name`,
            },
        });
    }

    /**
     * Allows you to retrieve a group
     * @returns Group The group object
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    public static getGroupById({
        id,
    }: {
        /**
         * The identifier of the group to get
         */
        id: string,
    }): CancelablePromise<Group | ErrorModel> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/groups/{id}',
            path: {
                'id': id,
            },
            errors: {
                404: `Group not found`,
            },
        });
    }

    /**
     * Allows you to update a group
     * @returns Group Group updated successfully
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    public static updateGroup({
        id,
        body,
    }: {
        /**
         * The identifier of the group to get
         */
        id: string,
        /**
         * The group to update
         */
        body: Group,
    }): CancelablePromise<Group | ErrorModel> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/groups/{id}',
            path: {
                'id': id,
            },
            body: body,
            errors: {
                400: `Invalid group name`,
                404: `Group not found`,
                409: `Duplicate group name`,
            },
        });
    }

    /**
     * Allows you to remove a group
     * @returns ErrorModel Error occurred
     * @throws ApiError
     */
    public static deleteGroup({
        id,
    }: {
        /**
         * The identifier of the group to remove
         */
        id: string,
    }): CancelablePromise<ErrorModel> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/groups/{id}',
            path: {
                'id': id,
            },
            errors: {
                400: `Validation error`,
                404: `Group not found`,
                409: `One or more of the vehicles/drivers in this group exist only in this group - please add them to another group before deleting this one.`,
            },
        });
    }

}
