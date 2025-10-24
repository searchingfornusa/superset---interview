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
import { QueryFormData } from '../query';
import { AdhocFilter } from '../types';
/**
 * This method is used to get the query filters to be applied to the comparison query after
 * overriding the time range in case an extra form data is provided.
 * For example when rendering a chart that uses time comparison in a dashboard with time filters.
 * @param formData - the form data
 * @param extraFormData - the extra form data
 * @returns the query filters to be applied to the comparison query
 */
export declare const getComparisonFilters: (formData: QueryFormData, extraFormData: any) => AdhocFilter[];
export default getComparisonFilters;
//# sourceMappingURL=getComparisonFilters.d.ts.map