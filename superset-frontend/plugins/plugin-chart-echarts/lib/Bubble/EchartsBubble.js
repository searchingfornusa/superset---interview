import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import Echart from '../components/Echart';
export default function EchartsBubble(props) {
    const { height, width, echartOptions, refs, formData } = props;
    return (_jsx(Echart, { height: height, width: width, echartOptions: echartOptions, refs: refs, vizType: formData.vizType }));
}
//# sourceMappingURL=EchartsBubble.js.map