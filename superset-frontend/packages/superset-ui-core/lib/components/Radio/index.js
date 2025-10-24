import { jsx as _jsx } from "@emotion/react/jsx-runtime";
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
import { Radio as AntRadio, } from 'antd';
import { Space } from '../Space';
const RadioGroup = ({ spaceConfig, options, ...props }) => {
    const content = options.map((option) => (_jsx(AntRadio, { value: option.value, children: option.label }, option.value)));
    return (_jsx(AntRadio.Group, { ...props, children: spaceConfig ? _jsx(Space, { ...spaceConfig, children: content }) : content }));
};
export const Radio = Object.assign(AntRadio, {
    GroupWrapper: RadioGroup,
    Button: AntRadio.Button,
});
//# sourceMappingURL=index.js.map