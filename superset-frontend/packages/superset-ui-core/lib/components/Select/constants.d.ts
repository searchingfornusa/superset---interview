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
import { LabeledValue as AntdLabeledValue } from 'antd/es/select';
import { RawValue } from './types';
export declare const MAX_TAG_COUNT = 4;
export declare const TOKEN_SEPARATORS: string[];
export declare const EMPTY_OPTIONS: never[];
export declare const DEFAULT_PAGE_SIZE = 100;
export declare const SELECT_ALL_VALUE: RawValue;
export declare const VIRTUAL_THRESHOLD = 20;
export declare const SELECT_ALL_OPTION: {
    value: string;
    label: string;
};
export declare const DEFAULT_SORT_COMPARATOR: (a: AntdLabeledValue, b: AntdLabeledValue, search?: string) => number;
//# sourceMappingURL=constants.d.ts.map