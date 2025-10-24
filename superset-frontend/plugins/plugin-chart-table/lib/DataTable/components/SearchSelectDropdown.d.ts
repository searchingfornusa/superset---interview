import { SearchOption } from '../../types';
interface SearchSelectDropdownProps {
    /** The currently selected search column value */
    value?: string;
    /** Function triggered when a new search column is selected */
    onChange: (searchCol: string) => void;
    /** Available search column options to populate the dropdown */
    searchOptions: SearchOption[];
}
declare function SearchSelectDropdown({ value, onChange, searchOptions, }: SearchSelectDropdownProps): import("@emotion/react/jsx-runtime").JSX.Element;
export default SearchSelectDropdown;
//# sourceMappingURL=SearchSelectDropdown.d.ts.map