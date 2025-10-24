/*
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
import { createSelector, lruMemoize } from 'reselect';
import { convertKeysToCamelCase, } from '../..';
import { supersetTheme } from '../../theme';
const DEFAULT_WIDTH = 800;
const DEFAULT_HEIGHT = 600;
export default class ChartProps {
    constructor(config = {
        theme: supersetTheme,
    }) {
        const { annotationData = {}, datasource = {}, formData = {}, hooks = {}, ownState = {}, filterState = {}, legendState, legendIndex, initialValues = {}, queriesData = [], behaviors = [], displaySettings = {}, width = DEFAULT_WIDTH, height = DEFAULT_HEIGHT, appSection, isRefreshing, inputRef, inContextMenu = false, emitCrossFilters = false, theme, } = config;
        this.width = width;
        this.height = height;
        this.annotationData = annotationData;
        this.datasource = convertKeysToCamelCase(datasource);
        this.rawDatasource = datasource;
        this.formData = convertKeysToCamelCase(formData);
        this.rawFormData = formData;
        this.hooks = hooks;
        this.initialValues = initialValues;
        this.queriesData = queriesData;
        this.ownState = ownState;
        this.filterState = filterState;
        this.legendState = legendState;
        this.legendIndex = legendIndex;
        this.behaviors = behaviors;
        this.displaySettings = displaySettings;
        this.appSection = appSection;
        this.isRefreshing = isRefreshing;
        this.inputRef = inputRef;
        this.inContextMenu = inContextMenu;
        this.emitCrossFilters = emitCrossFilters;
        this.theme = theme;
    }
}
// eslint-disable-next-line func-name-matching
ChartProps.createSelector = function create() {
    return createSelector((input) => input.annotationData, input => input.datasource, input => input.formData, input => input.height, input => input.hooks, input => input.initialValues, input => input.queriesData, input => input.width, input => input.ownState, input => input.filterState, input => input.legendState, input => input.legendIndex, input => input.behaviors, input => input.displaySettings, input => input.appSection, input => input.isRefreshing, input => input.inputRef, input => input.inContextMenu, input => input.emitCrossFilters, input => input.theme, (annotationData, datasource, formData, height, hooks, initialValues, queriesData, width, ownState, filterState, legendState, legendIndex, behaviors, displaySettings, appSection, isRefreshing, inputRef, inContextMenu, emitCrossFilters, theme) => new ChartProps({
        annotationData,
        datasource,
        formData,
        height,
        hooks,
        initialValues,
        queriesData,
        ownState,
        filterState,
        legendState,
        legendIndex,
        width,
        behaviors,
        displaySettings,
        appSection,
        isRefreshing,
        inputRef,
        inContextMenu,
        emitCrossFilters,
        theme,
    }), 
    // Below config is to retain usage of 1-sized `lruMemoize` object in Reselect v4
    // Reselect v5 introduces `weakMapMemoize` which is more performant but potentially memory-leaky
    // due to infinite cache size.
    // Source: https://github.com/reduxjs/reselect/releases/tag/v5.0.1
    {
        memoize: lruMemoize,
        argsMemoize: lruMemoize,
        memoizeOptions: {
            maxSize: 10,
        },
    });
};
//# sourceMappingURL=ChartProps.js.map