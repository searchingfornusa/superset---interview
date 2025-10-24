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
import type { ColumnsType } from 'antd/es/table';
interface IInteractiveColumn extends HTMLElement {
    mouseDown: boolean;
    oldX: number;
    oldWidth: number;
    draggable: boolean;
}
export default class InteractiveTableUtils {
    tableRef: HTMLTableElement | null;
    columnRef: IInteractiveColumn | null;
    setDerivedColumns: Function;
    isDragging: boolean;
    resizable: boolean;
    reorderable: boolean;
    derivedColumns: ColumnsType<any>;
    RESIZE_INDICATOR_THRESHOLD: number;
    constructor(tableRef: HTMLTableElement, derivedColumns: ColumnsType<any>, setDerivedColumns: Function);
    clearListeners: () => void;
    setTableRef: (table: HTMLTableElement) => void;
    getColumnIndex: () => number;
    handleColumnDragStart: (ev: DragEvent) => void;
    handleDragDrop: (ev: DragEvent) => void;
    allowDrop: (ev: DragEvent) => void;
    handleMouseDown: (event: MouseEvent) => void;
    handleMouseMove: (event: MouseEvent) => void;
    handleMouseup: () => void;
    initializeResizableColumns: (resizable: boolean | undefined, table: HTMLTableElement | null) => void;
    initializeDragDropColumns: (reorderable: boolean | undefined, table: HTMLTableElement | null) => void;
}
export {};
//# sourceMappingURL=InteractiveTableUtils.d.ts.map