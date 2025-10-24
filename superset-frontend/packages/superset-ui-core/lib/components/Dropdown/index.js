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
import { cloneElement } from 'react';
import { Dropdown as AntdDropdown } from 'antd';
import { styled } from '@superset-ui/core';
import { Icons } from '@superset-ui/core/components/Icons';
import { IconOrientation, } from './types';
const MenuDots = styled.div `
  width: ${({ theme }) => theme.sizeUnit * 0.75}px;
  height: ${({ theme }) => theme.sizeUnit * 0.75}px;
  border-radius: 50%;
  background-color: ${({ theme }) => theme.colorFill};

  font-weight: ${({ theme }) => theme.fontWeightNormal};
  display: inline-flex;
  position: relative;

  &:hover {
    background-color: ${({ theme }) => theme.colorPrimary};

    &::before,
    &::after {
      background-color: ${({ theme }) => theme.colorPrimary};
    }
  }

  &::before,
  &::after {
    position: absolute;
    content: ' ';
    width: ${({ theme }) => theme.sizeUnit * 0.75}px;
    height: ${({ theme }) => theme.sizeUnit * 0.75}px;
    border-radius: 50%;
    background-color: ${({ theme }) => theme.colorFill};
  }

  &::before {
    top: ${({ theme }) => theme.sizeUnit}px;
  }

  &::after {
    bottom: ${({ theme }) => theme.sizeUnit}px;
  }
`;
const MenuDotsWrapper = styled.div `
  display: flex;
  align-items: center;
  padding: ${({ theme }) => theme.sizeUnit * 2}px;
  padding-left: ${({ theme }) => theme.sizeUnit}px;
`;
const RenderIcon = (iconOrientation = IconOrientation.Vertical) => {
    const component = iconOrientation === IconOrientation.Horizontal ? (_jsx(Icons.EllipsisOutlined, { iconSize: "xl" })) : (_jsx(MenuDots, {}));
    return component;
};
export const MenuDotsDropdown = ({ overlay, iconOrientation = IconOrientation.Vertical, ...rest }) => (_jsx(AntdDropdown, { popupRender: () => overlay, ...rest, children: _jsx(MenuDotsWrapper, { "data-test": "dropdown-trigger", children: RenderIcon(iconOrientation) }) }));
export const NoAnimationDropdown = (props) => {
    const { children, onBlur, onKeyDown, ...rest } = props;
    const childrenWithProps = cloneElement(children, {
        onBlur,
        onKeyDown,
    });
    return (_jsx(AntdDropdown, { autoFocus: true, overlayStyle: props.overlayStyle, ...rest, children: childrenWithProps }));
};
export const Dropdown = (props) => (_jsx(AntdDropdown, { autoFocus: true, ...props }));
//# sourceMappingURL=index.js.map