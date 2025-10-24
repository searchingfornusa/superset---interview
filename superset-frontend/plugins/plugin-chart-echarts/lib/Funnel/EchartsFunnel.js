import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import Echart from '../components/Echart';
import { allEventHandlers } from '../utils/eventHandlers';
export default function EchartsFunnel(props) {
    const { height, width, echartOptions, selectedValues, refs, formData } = props;
    const eventHandlers = allEventHandlers(props);
    return (_jsx(Echart, { refs: refs, height: height, width: width, echartOptions: echartOptions, eventHandlers: eventHandlers, selectedValues: selectedValues, vizType: formData.vizType }));
}
//# sourceMappingURL=EchartsFunnel.js.map