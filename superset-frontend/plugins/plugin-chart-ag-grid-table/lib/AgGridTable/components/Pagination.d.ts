/// <reference types="react" />
interface PaginationProps {
    currentPage: number;
    pageSize: number;
    totalRows: number;
    pageSizeOptions: number[];
    onServerPaginationChange: (pageNumber: number, pageSize: number) => void;
    onServerPageSizeChange: (pageSize: number) => void;
    sliceId: number;
}
declare const Pagination: React.FC<PaginationProps>;
export default Pagination;
//# sourceMappingURL=Pagination.d.ts.map