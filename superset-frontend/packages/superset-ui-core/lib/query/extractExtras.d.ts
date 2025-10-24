import { TimeGranularity, QueryFormData } from '@superset-ui/core';
import { AppliedTimeExtras, QueryObjectExtras, QueryObjectFilterClause } from './types';
type ExtraFilterQueryField = {
    time_range?: string;
    granularity_sqla?: string;
    time_grain_sqla?: TimeGranularity;
    granularity?: string;
    time_compare?: string;
};
type ExtractedExtra = ExtraFilterQueryField & {
    filters: QueryObjectFilterClause[];
    extras: QueryObjectExtras;
    applied_time_extras: AppliedTimeExtras;
};
export default function extractExtras(formData: QueryFormData): ExtractedExtra;
export {};
//# sourceMappingURL=extractExtras.d.ts.map