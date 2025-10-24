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
import { ComponentType, ForwardRefExoticComponent, PropsWithoutRef, RefAttributes } from 'react';
import type { PlaceholderProps } from './types';
/**
 * Asynchronously import an ES module as a React component, render a placeholder
 * first (if provided) and re-render once import is complete.
 */
export declare function AsyncEsmComponent<P = PlaceholderProps, M = ComponentType<P> | {
    default: ComponentType<P>;
}>(
/**
 * A promise generator that returns the React component to render.
 */
loadComponent: Promise<M> | (() => Promise<M>), 
/**
 * Placeholder while still importing.
 */
placeholder?: ComponentType<PlaceholderProps & Partial<P>> | null): ForwardRefExoticComponent<PropsWithoutRef<P & {
    showLoadingForImport?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    placeholderStyle?: import("react").CSSProperties | undefined;
} & {
    [key: string]: any;
}> & RefAttributes<ComponentType<P & {
    showLoadingForImport?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    placeholderStyle?: import("react").CSSProperties | undefined;
} & {
    [key: string]: any;
}>>> & {
    preload?: (() => Promise<M>) | undefined;
} & {
    preload: () => Promise<M>;
};
export type { PlaceholderProps };
//# sourceMappingURL=index.d.ts.map