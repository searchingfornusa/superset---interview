import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import { StyledSelect } from '../../styles';
function SearchSelectDropdown({ value, onChange, searchOptions, }) {
    return (_jsx(StyledSelect, { className: "search-select", value: value || (searchOptions?.[0]?.value ?? ''), options: searchOptions, onChange: onChange }));
}
export default SearchSelectDropdown;
//# sourceMappingURL=SearchSelectDropdown.js.map