/* eslint camelcase: 0 */
/**
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */
import { GenericDataType } from '@apache-superset/core/api/core';
import { DatasourceType } from './Datasource';
// Keep in sync with superset/errors.py
export const ErrorTypeEnum = {
    // Frontend errors
    FRONTEND_CSRF_ERROR: 'FRONTEND_CSRF_ERROR',
    FRONTEND_NETWORK_ERROR: 'FRONTEND_NETWORK_ERROR',
    FRONTEND_TIMEOUT_ERROR: 'FRONTEND_TIMEOUT_ERROR',
    // DB Engine errors
    GENERIC_DB_ENGINE_ERROR: 'GENERIC_DB_ENGINE_ERROR',
    COLUMN_DOES_NOT_EXIST_ERROR: 'COLUMN_DOES_NOT_EXIST_ERROR',
    TABLE_DOES_NOT_EXIST_ERROR: 'TABLE_DOES_NOT_EXIST_ERROR',
    SCHEMA_DOES_NOT_EXIST_ERROR: 'SCHEMA_DOES_NOT_EXIST_ERROR',
    CONNECTION_INVALID_USERNAME_ERROR: 'CONNECTION_INVALID_USERNAME_ERROR',
    CONNECTION_INVALID_PASSWORD_ERROR: 'CONNECTION_INVALID_PASSWORD_ERROR',
    CONNECTION_INVALID_HOSTNAME_ERROR: 'CONNECTION_INVALID_HOSTNAME_ERROR',
    CONNECTION_PORT_CLOSED_ERROR: 'CONNECTION_PORT_CLOSED_ERROR',
    CONNECTION_INVALID_PORT_ERROR: 'CONNECTION_INVALID_PORT_ERROR',
    CONNECTION_HOST_DOWN_ERROR: 'CONNECTION_HOST_DOWN_ERROR',
    CONNECTION_ACCESS_DENIED_ERROR: 'CONNECTION_ACCESS_DENIED_ERROR',
    CONNECTION_UNKNOWN_DATABASE_ERROR: 'CONNECTION_UNKNOWN_DATABASE_ERROR',
    CONNECTION_DATABASE_PERMISSIONS_ERROR: 'CONNECTION_DATABASE_PERMISSIONS_ERROR',
    CONNECTION_MISSING_PARAMETERS_ERROR: 'CONNECTION_MISSING_PARAMETERS_ERROR',
    OBJECT_DOES_NOT_EXIST_ERROR: 'OBJECT_DOES_NOT_EXIST_ERROR',
    SYNTAX_ERROR: 'SYNTAX_ERROR',
    CONNECTION_DATABASE_TIMEOUT: 'CONNECTION_DATABASE_TIMEOUT',
    // Viz errors
    VIZ_GET_DF_ERROR: 'VIZ_GET_DF_ERROR',
    UNKNOWN_DATASOURCE_TYPE_ERROR: 'UNKNOWN_DATASOURCE_TYPE_ERROR',
    FAILED_FETCHING_DATASOURCE_INFO_ERROR: 'FAILED_FETCHING_DATASOURCE_INFO_ERROR',
    // Security access errors
    TABLE_SECURITY_ACCESS_ERROR: 'TABLE_SECURITY_ACCESS_ERROR',
    DATASOURCE_SECURITY_ACCESS_ERROR: 'DATASOURCE_SECURITY_ACCESS_ERROR',
    DATABASE_SECURITY_ACCESS_ERROR: 'DATABASE_SECURITY_ACCESS_ERROR',
    QUERY_SECURITY_ACCESS_ERROR: 'QUERY_SECURITY_ACCESS_ERROR',
    MISSING_OWNERSHIP_ERROR: 'MISSING_OWNERSHIP_ERROR',
    USER_ACTIVITY_SECURITY_ACCESS_ERROR: 'USER_ACTIVITY_SECURITY_ACCESS_ERROR',
    DASHBOARD_SECURITY_ACCESS_ERROR: 'DASHBOARD_SECURITY_ACCESS_ERROR',
    CHART_SECURITY_ACCESS_ERROR: 'CHART_SECURITY_ACCESS_ERROR',
    OAUTH2_REDIRECT: 'OAUTH2_REDIRECT',
    OAUTH2_REDIRECT_ERROR: 'OAUTH2_REDIRECT_ERROR',
    // Other errors
    BACKEND_TIMEOUT_ERROR: 'BACKEND_TIMEOUT_ERROR',
    DATABASE_NOT_FOUND_ERROR: 'DATABASE_NOT_FOUND_ERROR',
    // Sql Lab errors
    MISSING_TEMPLATE_PARAMS_ERROR: 'MISSING_TEMPLATE_PARAMS_ERROR',
    INVALID_TEMPLATE_PARAMS_ERROR: 'INVALID_TEMPLATE_PARAMS_ERROR',
    RESULTS_BACKEND_NOT_CONFIGURED_ERROR: 'RESULTS_BACKEND_NOT_CONFIGURED_ERROR',
    DML_NOT_ALLOWED_ERROR: 'DML_NOT_ALLOWED_ERROR',
    INVALID_CTAS_QUERY_ERROR: 'INVALID_CTAS_QUERY_ERROR',
    INVALID_CVAS_QUERY_ERROR: 'INVALID_CVAS_QUERY_ERROR',
    SQLLAB_TIMEOUT_ERROR: 'SQLLAB_TIMEOUT_ERROR',
    RESULTS_BACKEND_ERROR: 'RESULTS_BACKEND_ERROR',
    ASYNC_WORKERS_ERROR: 'ASYNC_WORKERS_ERROR',
    ADHOC_SUBQUERY_NOT_ALLOWED_ERROR: 'ADHOC_SUBQUERY_NOT_ALLOWED_ERROR',
    INVALID_SQL_ERROR: 'INVALID_SQL_ERROR',
    RESULT_TOO_LARGE_ERROR: 'RESULT_TOO_LARGE_ERROR',
    // Generic errors
    GENERIC_COMMAND_ERROR: 'GENERIC_COMMAND_ERROR',
    GENERIC_BACKEND_ERROR: 'GENERIC_BACKEND_ERROR',
    // API errors
    INVALID_PAYLOAD_FORMAT_ERROR: 'INVALID_PAYLOAD_FORMAT_ERROR',
    INVALID_PAYLOAD_SCHEMA_ERROR: 'INVALID_PAYLOAD_SCHEMA_ERROR',
    MARSHMALLOW_ERROR: 'MARSHMALLOW_ERROR',
    // Report errors
    REPORT_NOTIFICATION_ERROR: 'REPORT_NOTIFICATION_ERROR',
};
export const CtasEnum = {
    TABLE: 'TABLE',
    VIEW: 'VIEW',
};
// Possible states of a query object for processing on the server
export var QueryState;
(function (QueryState) {
    QueryState["Started"] = "started";
    QueryState["Stopped"] = "stopped";
    QueryState["Failed"] = "failed";
    QueryState["Pending"] = "pending";
    QueryState["Running"] = "running";
    QueryState["Scheduled"] = "scheduled";
    QueryState["Success"] = "success";
    QueryState["Fetching"] = "fetching";
    QueryState["TimedOut"] = "timed_out";
})(QueryState || (QueryState = {}));
// Indicates a Query's state is still processing
export const runningQueryStateList = [
    QueryState.Running,
    QueryState.Started,
    QueryState.Pending,
    QueryState.Fetching,
    QueryState.Scheduled,
];
// Indicates a Query's state has completed processing regardless of success / failure
export const concludedQueryStateList = [
    QueryState.Stopped,
    QueryState.Failed,
    QueryState.Success,
    QueryState.TimedOut,
];
// todo: move out from typing
export const testQuery = {
    id: 'clientId2353',
    dbId: 1,
    sql: 'SELECT * FROM something',
    sqlEditorId: 'dfsadfs',
    tab: 'unimportant',
    tempTable: '',
    ctas: false,
    cached: false,
    errorMessage: null,
    extra: { progress: null },
    isDataPreview: false,
    progress: 0,
    resultsKey: null,
    state: QueryState.Success,
    tempSchema: null,
    trackingUrl: null,
    templateParams: null,
    rows: 42,
    queryLimit: 100,
    limitingFactor: '',
    endDttm: 1476910579693,
    duration: '',
    startDttm: 1476910566092.96,
    time: {},
    user: {},
    userId: 1,
    db: {},
    started: '',
    querylink: {},
    queryId: 1,
    executedSql: '',
    output: '',
    actions: {},
    type: DatasourceType.Query,
    columns: [
        {
            column_name: 'Column 1',
            type: 'STRING',
            is_dttm: false,
            type_generic: GenericDataType.String,
        },
        {
            column_name: 'Column 3',
            type: 'STRING',
            is_dttm: false,
            type_generic: GenericDataType.String,
        },
        {
            column_name: 'Column 2',
            type: 'TIMESTAMP',
            is_dttm: true,
            type_generic: GenericDataType.Temporal,
        },
    ],
};
export const testQueryResults = {
    results: {
        displayLimitReached: false,
        columns: [
            {
                column_name: 'Column 1',
                type: 'STRING',
                type_generic: GenericDataType.String,
                is_dttm: false,
            },
            {
                column_name: 'Column 3',
                type: 'STRING',
                type_generic: GenericDataType.String,
                is_dttm: false,
            },
            {
                column_name: 'Column 2',
                type: 'TIMESTAMP',
                type_generic: GenericDataType.Temporal,
                is_dttm: true,
            },
        ],
        data: [
            { 'Column 1': 'a', 'Column 2': 'b', 'Column 3': '2014-11-11T00:00:00' },
        ],
        expanded_columns: [],
        selected_columns: [
            {
                column_name: 'Column 1',
                type: 'STRING',
                type_generic: GenericDataType.String,
                is_dttm: false,
            },
            {
                column_name: 'Column 3',
                type: 'STRING',
                type_generic: GenericDataType.String,
                is_dttm: false,
            },
            {
                column_name: 'Column 2',
                type: 'TIMESTAMP',
                type_generic: GenericDataType.Temporal,
                is_dttm: true,
            },
        ],
        query: { limit: 6 },
    },
};
export const testQueryResponse = { ...testQuery, ...testQueryResults };
export var ContributionType;
(function (ContributionType) {
    ContributionType["Row"] = "row";
    ContributionType["Column"] = "column";
})(ContributionType || (ContributionType = {}));
export default {};
//# sourceMappingURL=Query.js.map