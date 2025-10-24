const getInitialSortState = (sortBy) => {
    if (Array.isArray(sortBy) && sortBy.length > 0) {
        return [
            {
                colId: sortBy[0]?.id,
                sort: sortBy[0]?.desc ? 'desc' : 'asc',
            },
        ];
    }
    return [];
};
export const shouldSort = ({ colId, sortDir, percentMetrics, serverPagination, gridInitialState, }) => {
    // percent metrics are not sortable
    if (percentMetrics.includes(colId))
        return false;
    // if server pagination is not enabled, return false
    // since this is server pagination sort
    if (!serverPagination)
        return false;
    const { colId: initialColId = '', sort: initialSortDir, } = gridInitialState?.sort?.sortModel?.[0] || {};
    // if the initial sort is the same as the current sort, return false
    if (initialColId === colId && initialSortDir === sortDir)
        return false;
    return true;
};
export default getInitialSortState;
//# sourceMappingURL=getInitialSortState.js.map