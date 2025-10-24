import { QueryFormColumn, QueryFormData } from '@superset-ui/core';
import { WordCloudVisualProps } from './chart/WordCloud';
export type WordCloudFormData = QueryFormData & WordCloudVisualProps & {
    series: QueryFormColumn;
};
//# sourceMappingURL=types.d.ts.map