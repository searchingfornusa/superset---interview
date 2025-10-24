import { TimeLocaleDefinition } from 'd3-time-format';
import TimeFormatter from '../TimeFormatter';
type FormatsByStep = Partial<{
    millisecond: string;
    second: string;
    minute: string;
    hour: string;
    day: string;
    week: string;
    month: string;
    year: string;
}>;
export default function createMultiFormatter({ id, label, description, formats, useLocalTime, locale, }: {
    id: string;
    label?: string;
    description?: string;
    formats?: FormatsByStep;
    useLocalTime?: boolean;
    locale?: TimeLocaleDefinition;
}): TimeFormatter;
export {};
//# sourceMappingURL=createMultiFormatter.d.ts.map