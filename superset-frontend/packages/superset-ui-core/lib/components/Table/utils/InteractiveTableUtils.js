import { SUPERSET_TABLE_COLUMN } from '..';
import { withinRange } from './utils';
export default class InteractiveTableUtils {
    constructor(tableRef, derivedColumns, setDerivedColumns) {
        this.clearListeners = () => {
            document.removeEventListener('mouseup', this.handleMouseup);
            this.initializeResizableColumns(false, this.tableRef);
            this.initializeDragDropColumns(false, this.tableRef);
        };
        this.setTableRef = (table) => {
            this.tableRef = table;
        };
        this.getColumnIndex = () => {
            let index = -1;
            const parent = this.columnRef?.parentNode;
            if (parent) {
                index = Array.prototype.indexOf.call(parent.children, this.columnRef);
            }
            return index;
        };
        this.handleColumnDragStart = (ev) => {
            const target = ev?.currentTarget;
            if (target) {
                this.columnRef = target;
            }
            this.isDragging = true;
            const index = this.getColumnIndex();
            const columnData = this.derivedColumns[index];
            const dragData = { index, columnData };
            ev?.dataTransfer?.setData(SUPERSET_TABLE_COLUMN, JSON.stringify(dragData));
        };
        this.handleDragDrop = (ev) => {
            const data = ev.dataTransfer?.getData?.(SUPERSET_TABLE_COLUMN);
            if (data) {
                ev.preventDefault();
                const parent = ev.currentTarget
                    ?.parentNode;
                const dropIndex = Array.prototype.indexOf.call(parent.children, ev.currentTarget);
                const dragIndex = this.getColumnIndex();
                const columnsCopy = [...this.derivedColumns];
                const removedItem = columnsCopy.slice(dragIndex, dragIndex + 1);
                columnsCopy.splice(dragIndex, 1);
                columnsCopy.splice(dropIndex, 0, removedItem[0]);
                this.derivedColumns = [...columnsCopy];
                this.setDerivedColumns(columnsCopy);
            }
        };
        this.allowDrop = (ev) => {
            ev.preventDefault();
        };
        this.handleMouseDown = (event) => {
            const target = event?.currentTarget;
            if (target) {
                this.columnRef = target;
                if (event &&
                    withinRange(event.offsetX, target.offsetWidth, this.RESIZE_INDICATOR_THRESHOLD)) {
                    target.mouseDown = true;
                    target.oldX = event.x;
                    target.oldWidth = target.offsetWidth;
                    target.draggable = false;
                }
                else if (this.reorderable) {
                    target.draggable = true;
                }
            }
        };
        this.handleMouseMove = (event) => {
            if (this.resizable === true && !this.isDragging) {
                const target = event.currentTarget;
                if (event &&
                    withinRange(event.offsetX, target.offsetWidth, this.RESIZE_INDICATOR_THRESHOLD)) {
                    target.style.cursor = 'col-resize';
                }
                else {
                    target.style.cursor = 'default';
                }
                const column = this.columnRef;
                if (column?.mouseDown) {
                    let width = column.oldWidth;
                    const diff = event.x - column.oldX;
                    if (column.oldWidth + (event.x - column.oldX) > 0) {
                        width = column.oldWidth + diff;
                    }
                    const colIndex = this.getColumnIndex();
                    if (!Number.isNaN(colIndex)) {
                        const columnDef = { ...this.derivedColumns[colIndex] };
                        columnDef.width = width;
                        this.derivedColumns[colIndex] = columnDef;
                        this.setDerivedColumns([...this.derivedColumns]);
                    }
                }
            }
        };
        this.handleMouseup = () => {
            if (this.columnRef) {
                this.columnRef.mouseDown = false;
                this.columnRef.style.cursor = 'default';
                this.columnRef.draggable = false;
            }
            this.isDragging = false;
        };
        this.initializeResizableColumns = (resizable = false, table) => {
            this.tableRef = table;
            const header = this.tableRef?.rows?.[0];
            if (header) {
                const { cells } = header;
                const len = cells.length;
                for (let i = 0; i < len; i += 1) {
                    const cell = cells[i];
                    if (resizable === true) {
                        this.resizable = true;
                        cell.addEventListener('mousedown', this.handleMouseDown);
                        cell.addEventListener('mousemove', this.handleMouseMove, true);
                    }
                    else {
                        this.resizable = false;
                        cell.removeEventListener('mousedown', this.handleMouseDown);
                        cell.removeEventListener('mousemove', this.handleMouseMove, true);
                    }
                }
            }
        };
        this.initializeDragDropColumns = (reorderable = false, table) => {
            this.tableRef = table;
            const header = this.tableRef?.rows?.[0];
            if (header) {
                const { cells } = header;
                const len = cells.length;
                for (let i = 0; i < len; i += 1) {
                    const cell = cells[i];
                    if (reorderable === true) {
                        this.reorderable = true;
                        cell.addEventListener('mousedown', this.handleMouseDown);
                        cell.addEventListener('dragover', this.allowDrop);
                        cell.addEventListener('dragstart', this.handleColumnDragStart);
                        cell.addEventListener('drop', this.handleDragDrop);
                    }
                    else {
                        this.reorderable = false;
                        cell.draggable = false;
                        cell.removeEventListener('mousedown', this.handleMouseDown);
                        cell.removeEventListener('dragover', this.allowDrop);
                        cell.removeEventListener('dragstart', this.handleColumnDragStart);
                        cell.removeEventListener('drop', this.handleDragDrop);
                    }
                }
            }
        };
        this.setDerivedColumns = setDerivedColumns;
        this.tableRef = tableRef;
        this.isDragging = false;
        this.RESIZE_INDICATOR_THRESHOLD = 8;
        this.resizable = false;
        this.reorderable = false;
        this.derivedColumns = [...derivedColumns];
        document.addEventListener('mouseup', this.handleMouseup);
    }
}
//# sourceMappingURL=InteractiveTableUtils.js.map