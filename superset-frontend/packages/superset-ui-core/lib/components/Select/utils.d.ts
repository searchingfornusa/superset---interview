import { ReactElement, RefObject } from 'react';
import { LabeledValue as AntdLabeledValue } from '.';
import { CustomLabeledValue, RawValue, V } from './types';
export declare function isObject(value: unknown): value is Record<string, unknown>;
export declare function isLabeledValue(value: unknown): value is AntdLabeledValue;
export declare function getValue(option: string | number | AntdLabeledValue | null | undefined): (string | number) | null | undefined;
export declare function isEqual(a: V | CustomLabeledValue, b: V | CustomLabeledValue, key: string): boolean;
export declare function getOption(value: V, options?: V | CustomLabeledValue | (V | CustomLabeledValue)[], checkLabel?: boolean): V | CustomLabeledValue;
export declare function hasOption(value: V, options?: V | CustomLabeledValue | (V | CustomLabeledValue)[], checkLabel?: boolean): boolean;
/**
 * It creates a comparator to check for a specific property.
 * Can be used with string and number property values.
 * */
export declare const propertyComparator: (property: string) => (a: AntdLabeledValue, b: AntdLabeledValue) => number;
export declare const sortSelectedFirstHelper: (a: AntdLabeledValue, b: AntdLabeledValue, selectValue: string | number | RawValue[] | AntdLabeledValue | AntdLabeledValue[] | undefined | null) => number;
export declare const sortComparatorWithSearchHelper: (a: AntdLabeledValue, b: AntdLabeledValue, inputValue: string, sortCallback: (a: AntdLabeledValue, b: AntdLabeledValue) => number, sortComparator: (a: AntdLabeledValue, b: AntdLabeledValue, search?: string | undefined) => number) => number;
export declare const sortComparatorForNoSearchHelper: (a: AntdLabeledValue, b: AntdLabeledValue, sortCallback: (a: AntdLabeledValue, b: AntdLabeledValue) => number, sortComparator: (a: AntdLabeledValue, b: AntdLabeledValue, search?: string | undefined) => number) => number;
export declare const getSuffixIcon: (isLoading: boolean | undefined, showSearch: boolean, isDropdownVisible: boolean) => import("@emotion/react/jsx-runtime").JSX.Element;
export declare const dropDownRenderHelper: (originNode: ReactElement & {
    ref?: RefObject<HTMLElement>;
}, isDropdownVisible: boolean, isLoading: boolean | undefined, optionsLength: number, helperText: string | undefined, errorComponent?: JSX.Element, bulkSelectComponents?: JSX.Element) => import("@emotion/react/jsx-runtime").JSX.Element;
export declare const handleFilterOptionHelper: (search: string, option: AntdLabeledValue, optionFilterProps: string[], filterOption: boolean | Function) => any;
export declare const mapValues: (values: import("rc-select/lib/Select").DefaultOptionType[], labelInValue: boolean) => (Record<string, any> | any)[];
export declare const mapOptions: (values: import("rc-select/lib/Select").DefaultOptionType[]) => Record<string, any>[];
//# sourceMappingURL=utils.d.ts.map