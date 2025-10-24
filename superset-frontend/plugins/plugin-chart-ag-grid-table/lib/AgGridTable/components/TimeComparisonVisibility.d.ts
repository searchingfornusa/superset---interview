/// <reference types="react" />
interface ComparisonColumn {
    key: string;
    label: string;
}
interface TimeComparisonVisibilityProps {
    comparisonColumns: ComparisonColumn[];
    selectedComparisonColumns: string[];
    onSelectionChange: (selectedColumns: string[]) => void;
}
declare const TimeComparisonVisibility: React.FC<TimeComparisonVisibilityProps>;
export default TimeComparisonVisibility;
//# sourceMappingURL=TimeComparisonVisibility.d.ts.map