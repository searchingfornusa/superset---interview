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
import { t, styled } from '@superset-ui/core';
import { useState, useRef, useEffect } from 'react';
import { FormLabel } from '../Form';
import { Input } from '../Input';
import { Modal } from '../Modal';
const StyledDiv = styled.div `
  padding-top: 8px;
  width: 50%;
  label {
    color: ${({ theme }) => theme.colorTextLabel};
  }
`;
export function DeleteModal({ description, onConfirm, onHide, open, title, name, }) {
    const [disableChange, setDisableChange] = useState(true);
    const [confirmation, setConfirmation] = useState('');
    const inputRef = useRef(null);
    useEffect(() => {
        if (open && inputRef.current) {
            inputRef.current.focus();
        }
    }, [open]);
    const hide = () => {
        setConfirmation('');
        onHide();
    };
    const confirm = () => {
        setConfirmation('');
        onConfirm();
    };
    const onChange = (event) => {
        const targetValue = event.target.value ?? '';
        setDisableChange(targetValue.toUpperCase() !== t('DELETE'));
        setConfirmation(targetValue);
    };
    const onPressEnter = () => {
        if (!disableChange) {
            confirm();
        }
    };
    return (_jsxs(Modal, { disablePrimaryButton: disableChange, onHide: hide, onHandledPrimaryAction: confirm, primaryButtonName: t('Delete'), primaryButtonStyle: "danger", show: open, name: name, title: title, centered: true, children: [description, _jsxs(StyledDiv, { children: [_jsx(FormLabel, { htmlFor: "delete", children: t('Type "%s" to confirm', t('DELETE')) }), _jsx(Input, { "data-test": "delete-modal-input", type: "text", id: "delete", autoComplete: "off", value: confirmation, onChange: onChange, onPressEnter: onPressEnter, ref: inputRef })] })] }));
}
//# sourceMappingURL=index.js.map