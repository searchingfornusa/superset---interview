import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import Echart from '../components/Echart';
export default function Sankey(props) {
    const { height, width, echartOptions, refs } = props;
    return (_jsx(Echart, { refs: refs, height: height, width: width, echartOptions: echartOptions }));
}
//# sourceMappingURL=Sankey.js.map