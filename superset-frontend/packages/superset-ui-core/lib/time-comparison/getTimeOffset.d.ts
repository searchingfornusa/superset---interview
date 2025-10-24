export declare const parseDttmToDate: (dttm: string, isEndDate?: boolean, computingShifts?: boolean) => Date | null;
export declare const computeCustomDateTime: (dttm: string, grain: string, grainValue: number) => Date | null;
type TimeOffsetArgs = {
    timeRangeFilter: any;
    shifts: string[];
    startDate: string;
    includeFutureOffsets?: boolean;
};
export declare const getTimeOffset: ({ timeRangeFilter, shifts, startDate, includeFutureOffsets, }: TimeOffsetArgs) => string[];
export {};
//# sourceMappingURL=getTimeOffset.d.ts.map