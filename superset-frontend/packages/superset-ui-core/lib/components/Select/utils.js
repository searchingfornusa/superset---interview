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
import { ensureIsArray, t } from '@superset-ui/core';
import { Icons } from '@superset-ui/core/components/Icons';
import { SELECT_ALL_VALUE } from '.';
import { StyledHelperText, StyledLoadingText, StyledSpin } from './styles';
export function isObject(value) {
    return (value !== null &&
        typeof value === 'object' &&
        Array.isArray(value) === false);
}
export function isLabeledValue(value) {
    return isObject(value) && 'value' in value && 'label' in value;
}
export function getValue(option) {
    return isLabeledValue(option) ? option.value : option;
}
export function isEqual(a, b, key) {
    const actualA = isObject(a) && key in a ? a[key] : a;
    const actualB = isObject(b) && key in b ? b[key] : b;
    // When comparing the values we use the equality
    // operator to automatically convert different types
    // eslint-disable-next-line eqeqeq
    return actualA == actualB;
}
export function getOption(value, options, checkLabel = false) {
    const optionsArray = ensureIsArray(options);
    return optionsArray.find(x => isEqual(x, value, 'value') || (checkLabel && isEqual(x, value, 'label')));
}
export function hasOption(value, options, checkLabel = false) {
    return getOption(value, options, checkLabel) !== undefined;
}
/**
 * It creates a comparator to check for a specific property.
 * Can be used with string and number property values.
 * */
export const propertyComparator = (property) => (a, b) => {
    const propertyA = a[property];
    const propertyB = b[property];
    if (typeof propertyA === 'string' && typeof propertyB === 'string') {
        return propertyA.localeCompare(propertyB);
    }
    if (typeof propertyA === 'number' && typeof propertyB === 'number') {
        return propertyA - propertyB;
    }
    return String(propertyA).localeCompare(String(propertyB)); // fallback to string comparison
};
export const sortSelectedFirstHelper = (a, b, selectValue) => {
    if (a.value === SELECT_ALL_VALUE)
        return -1;
    if (b.value === SELECT_ALL_VALUE)
        return 1;
    return selectValue && a.value !== undefined && b.value !== undefined
        ? Number(hasOption(b.value, selectValue)) -
            Number(hasOption(a.value, selectValue))
        : 0;
};
export const sortComparatorWithSearchHelper = (a, b, inputValue, sortCallback, sortComparator) => sortCallback(a, b) || sortComparator(a, b, inputValue);
export const sortComparatorForNoSearchHelper = (a, b, sortCallback, sortComparator) => sortCallback(a, b) || sortComparator(a, b, '');
// use a function instead of component since every rerender of the
// Select component will create a new component
export const getSuffixIcon = (isLoading, showSearch, isDropdownVisible) => {
    if (isLoading) {
        return _jsx(StyledSpin, { size: "small" });
    }
    if (showSearch && isDropdownVisible) {
        return _jsx(Icons.SearchOutlined, { iconSize: "s" });
    }
    return _jsx(Icons.DownOutlined, { iconSize: "s", "aria-label": "down" });
};
export const dropDownRenderHelper = (originNode, isDropdownVisible, isLoading, optionsLength, helperText, errorComponent, bulkSelectComponents) => {
    if (!isDropdownVisible) {
        originNode.ref?.current?.scrollTo({ top: 0 });
    }
    if (isLoading && optionsLength === 0) {
        return _jsx(StyledLoadingText, { children: t('Loading...') });
    }
    if (errorComponent) {
        return errorComponent;
    }
    // remap for accessibility for proper item count
    const accessibilityNode = {
        ...originNode,
        props: {
            ...originNode.props,
            flattenOptions: ensureIsArray(originNode.props.flattenOptions).map((opt, idx) => ({
                ...opt,
                data: {
                    ...opt.data,
                    'aria-setsize': originNode.props.flattenOptions?.length || 0,
                    'aria-posinset': idx + 1,
                },
            })),
        },
    };
    return (_jsxs(_Fragment, { children: [helperText && (_jsx(StyledHelperText, { role: "note", children: helperText })), accessibilityNode, bulkSelectComponents] }));
};
export const handleFilterOptionHelper = (search, option, optionFilterProps, filterOption) => {
    if (typeof filterOption === 'function') {
        return filterOption(search, option);
    }
    if (filterOption) {
        const searchValue = search.trim().toLowerCase();
        if (optionFilterProps?.length) {
            return optionFilterProps.some(prop => {
                const optionProp = option?.[prop]
                    ? String(option[prop])
                        .trim()
                        .toLowerCase()
                    : '';
                return optionProp.includes(searchValue);
            });
        }
    }
    return false;
};
export const mapValues = (values, labelInValue) => labelInValue
    ? values.map(opt => ({
        key: opt.value,
        value: opt.value,
        label: opt.label,
    }))
    : values.map(opt => opt.value);
export const mapOptions = (values) => values.map(opt => ({
    children: opt.label,
    key: opt.value,
    ...opt,
}));
//# sourceMappingURL=utils.js.map