/// <reference types="react" />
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
import { type CheckboxOptionType, type RadioGroupProps } from 'antd';
import { type SpaceProps } from '../Space';
export type RadioGroupWrapperProps = RadioGroupProps & {
    spaceConfig?: {
        direction?: SpaceProps['direction'];
        size?: SpaceProps['size'];
        align?: SpaceProps['align'];
        wrap?: SpaceProps['wrap'];
    };
    options: CheckboxOptionType[];
};
export declare const Radio: import("react").ForwardRefExoticComponent<import("antd").RadioProps & import("react").RefAttributes<import("rc-checkbox").CheckboxRef>> & {
    Group: import("react").NamedExoticComponent<RadioGroupProps & import("react").RefAttributes<HTMLDivElement>>;
    Button: import("react").ForwardRefExoticComponent<import("antd/es/radio/radioButton").RadioButtonProps & import("react").RefAttributes<import("rc-checkbox").CheckboxRef>>;
} & {
    GroupWrapper: ({ spaceConfig, options, ...props }: RadioGroupWrapperProps) => import("@emotion/react/jsx-runtime").JSX.Element;
    Button: import("react").ForwardRefExoticComponent<import("antd/es/radio/radioButton").RadioButtonProps & import("react").RefAttributes<import("rc-checkbox").CheckboxRef>>;
};
export type { RadioChangeEvent, RadioGroupProps, RadioProps, CheckboxOptionType, } from 'antd';
//# sourceMappingURL=index.d.ts.map