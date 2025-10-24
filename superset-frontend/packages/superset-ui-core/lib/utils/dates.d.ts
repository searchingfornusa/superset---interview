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
import dayjs, { Dayjs } from 'dayjs';
export declare const extendedDayjs: typeof dayjs;
export type { Dayjs };
export declare const fDuration: (t1: number, t2: number, format?: string) => string;
export declare const now: () => number;
export declare const epochTimeXHoursAgo: (h: number) => number;
export declare const epochTimeXDaysAgo: (d: number) => number;
export declare const epochTimeXYearsAgo: (y: number) => number;
export declare const isDST: (date: Dayjs, timezoneName: string) => boolean;
//# sourceMappingURL=dates.d.ts.map