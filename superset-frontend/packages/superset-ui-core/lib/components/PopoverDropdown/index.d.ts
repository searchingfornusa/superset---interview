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
import { Key } from 'react';
export interface OptionProps {
    value: string;
    label: string;
    className?: string;
}
export type OnChangeHandler = (key: Key) => void;
export type RenderElementHandler = (option: OptionProps) => JSX.Element;
export interface PopoverDropdownProps {
    id: string;
    options: OptionProps[];
    onChange: OnChangeHandler;
    value: string;
    renderButton?: RenderElementHandler;
    renderOption?: RenderElementHandler;
}
declare const PopoverDropdown: (props: PopoverDropdownProps) => import("@emotion/react/jsx-runtime").JSX.Element;
export default PopoverDropdown;
//# sourceMappingURL=index.d.ts.map