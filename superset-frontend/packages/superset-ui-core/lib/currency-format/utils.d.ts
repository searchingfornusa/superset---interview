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
import { Currency, QueryFormMetric, ValueFormatter } from '@superset-ui/core';
export declare const buildCustomFormatters: (metrics: QueryFormMetric | QueryFormMetric[] | undefined, savedCurrencyFormats: Record<string, Currency>, savedColumnFormats: Record<string, string>, d3Format: string | undefined, currencyFormat: Currency | undefined) => {};
export declare const getCustomFormatter: (customFormatters: Record<string, ValueFormatter>, metrics: QueryFormMetric | QueryFormMetric[] | undefined, key?: string) => ValueFormatter | undefined;
export declare const getValueFormatter: (metrics: QueryFormMetric | QueryFormMetric[] | undefined, savedCurrencyFormats: Record<string, Currency>, savedColumnFormats: Record<string, string>, d3Format: string | undefined, currencyFormat: Currency | undefined, key?: string) => ValueFormatter;
//# sourceMappingURL=utils.d.ts.map