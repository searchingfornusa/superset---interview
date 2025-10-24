import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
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
import { styled, t } from '@superset-ui/core';
import { Button, Icons, InfoTooltip, Tooltip, Flex } from '..';
import { Input } from '../Input';
import { FormLabel } from './FormLabel';
import { FormItem } from './FormItem';
const StyledInput = styled(Input) `
  margin: ${({ theme }) => `${theme.sizeUnit}px 0 ${theme.sizeUnit * 2}px`};
`;
const StyledInputPassword = styled(Input.Password) `
  margin: ${({ theme }) => `${theme.sizeUnit}px 0 ${theme.sizeUnit * 2}px`};
`;
const StyledFormGroup = styled('div') `
  input::-webkit-outer-spin-button,
  input::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  margin-bottom: ${({ theme }) => theme.sizeUnit * 3}px;
  .ant-form-item {
    margin-bottom: 0;
  }
`;
const StyledFormLabel = styled(FormLabel) `
  margin-bottom: 0;
`;
export const LabeledErrorBoundInput = ({ label, validationMethods, errorMessage, helpText, required = false, hasTooltip = false, tooltipText, id, className, visibilityToggle, get_url, description, isValidating = false, ...props }) => {
    const hasError = !!errorMessage;
    return (_jsxs(StyledFormGroup, { className: className, children: [_jsxs(Flex, { align: "center", children: [_jsx(StyledFormLabel, { htmlFor: id, required: required, children: label }), hasTooltip && _jsx(InfoTooltip, { tooltip: `${tooltipText}` })] }), _jsxs(FormItem, { validateTrigger: Object.keys(validationMethods), validateStatus: isValidating ? 'validating' : hasError ? 'error' : 'success', help: errorMessage || helpText, hasFeedback: !!hasError, children: [visibilityToggle || props.name === 'password' ? (_jsx(StyledInputPassword, { ...props, ...validationMethods, iconRender: visible => visible ? (_jsx(Tooltip, { title: t('Hide password.'), children: _jsx(Icons.EyeInvisibleOutlined, { iconSize: "m" }) })) : (_jsx(Tooltip, { title: t('Show password.'), children: _jsx(Icons.EyeOutlined, { iconSize: "m", "data-test": "icon-eye" }) })), role: "textbox" })) : (_jsx(StyledInput, { ...props, ...validationMethods })), get_url && description ? (_jsxs(Button, { type: "link", htmlType: "button", onClick: () => {
                            window.open(get_url);
                            return true;
                        }, children: ["Get ", description] })) : (_jsx("br", {}))] })] }));
};
export default LabeledErrorBoundInput;
//# sourceMappingURL=LabeledErrorBoundInput.js.map