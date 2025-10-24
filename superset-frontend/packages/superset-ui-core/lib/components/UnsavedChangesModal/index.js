import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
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
import { t } from '@superset-ui/core';
import { Icons, Modal, Typography, Button } from '@superset-ui/core/components';
export const UnsavedChangesModal = ({ showModal, onHide, handleSave, onConfirmNavigation, title = 'Unsaved Changes', body = "If you don't save, changes will be lost.", }) => (_jsx(Modal, { centered: true, responsive: true, onHide: onHide, show: showModal, width: "444px", title: _jsxs(_Fragment, { children: [_jsx(Icons.WarningOutlined, { iconSize: "m", style: { marginRight: 8 } }), title] }), footer: _jsxs(_Fragment, { children: [_jsx(Button, { buttonStyle: "secondary", onClick: onConfirmNavigation, children: t('Discard') }), _jsx(Button, { buttonStyle: "primary", onClick: handleSave, children: t('Save') })] }), children: _jsx(Typography.Text, { children: body }) }));
//# sourceMappingURL=index.js.map