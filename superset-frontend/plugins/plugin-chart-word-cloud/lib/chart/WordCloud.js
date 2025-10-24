import { jsx as _jsx } from "@emotion/react/jsx-runtime";
/*
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */
import { PureComponent } from 'react';
import cloudLayout from 'd3-cloud';
import { createEncoderFactory, } from 'encodable';
import { withTheme, seed, CategoricalColorNamespace, } from '@superset-ui/core';
import { isEqual } from 'lodash';
const seedRandom = seed('superset-ui');
export const ROTATION = {
    flat: () => 0,
    random: () => Math.floor(seedRandom() * 6 - 3) * 30,
    square: () => Math.floor(seedRandom() * 2) * 90,
};
const defaultProps = {
    encoding: {},
    rotation: 'flat',
};
const SCALE_FACTOR_STEP = 0.5;
const MAX_SCALE_FACTOR = 3;
const TOP_RESULTS_PERCENTAGE = 0.1;
class WordCloud extends PureComponent {
    constructor(props) {
        super(props);
        this.isComponentMounted = false;
        this.wordCloudEncoderFactory = createEncoderFactory({
            channelTypes: {
                color: 'Color',
                fontFamily: 'Category',
                fontSize: 'Numeric',
                fontWeight: 'Category',
                text: 'Text',
            },
            defaultEncoding: {
                color: { value: this.props.theme.colorTextLabel },
                fontFamily: { value: this.props.theme.fontFamily },
                fontSize: { value: 20 },
                fontWeight: { value: 'bold' },
                text: { value: '' },
            },
        });
        this.createEncoder = (encoding) => {
            const selector = this.wordCloudEncoderFactory.createSelector();
            return selector(encoding ?? {});
        };
        this.state = {
            words: [],
            scaleFactor: 1,
        };
        this.setWords = this.setWords.bind(this);
    }
    componentDidMount() {
        this.isComponentMounted = true;
        this.update();
    }
    componentDidUpdate(prevProps) {
        const { data, encoding, width, height, rotation } = this.props;
        if (!isEqual(prevProps.data, data) ||
            !isEqual(prevProps.encoding, encoding) ||
            prevProps.width !== width ||
            prevProps.height !== height ||
            prevProps.rotation !== rotation) {
            this.update();
        }
    }
    componentWillUnmount() {
        this.isComponentMounted = false;
    }
    setWords(words) {
        if (this.isComponentMounted) {
            this.setState({ words });
        }
    }
    update() {
        const { data, encoding } = this.props;
        const encoder = this.createEncoder(encoding);
        encoder.setDomainFromDataset(data);
        const sortedData = [...data].sort((a, b) => encoder.channels.fontSize.encodeDatum(b, 0) -
            encoder.channels.fontSize.encodeDatum(a, 0));
        const topResultsCount = Math.max(sortedData.length * TOP_RESULTS_PERCENTAGE, 10);
        const topResults = sortedData.slice(0, topResultsCount);
        this.generateCloud(encoder, 1, (words) => topResults.every((d) => words.find(({ text }) => encoder.channels.text.getValueFromDatum(d) === text)));
    }
    generateCloud(encoder, scaleFactor, isValid) {
        const { data, width, height, rotation } = this.props;
        cloudLayout()
            .size([width * scaleFactor, height * scaleFactor])
            .words(data.map((d) => ({ ...d })))
            .padding(5)
            .rotate(ROTATION[rotation] || ROTATION.flat)
            .text((d) => encoder.channels.text.getValueFromDatum(d))
            .font((d) => encoder.channels.fontFamily.encodeDatum(d, this.props.theme.fontFamily))
            .fontWeight((d) => encoder.channels.fontWeight.encodeDatum(d, 'normal'))
            .fontSize((d) => encoder.channels.fontSize.encodeDatum(d, 0))
            .on('end', (words) => {
            if (isValid(words) || scaleFactor > MAX_SCALE_FACTOR) {
                this.setWords(words);
            }
            else {
                this.generateCloud(encoder, scaleFactor + SCALE_FACTOR_STEP, isValid);
            }
        })
            .start();
    }
    render() {
        const { scaleFactor, words } = this.state;
        const { width, height, encoding, sliceId, colorScheme } = this.props;
        const encoder = this.createEncoder(encoding);
        encoder.channels.color.setDomainFromDataset(words);
        const colorFn = CategoricalColorNamespace.getScale(colorScheme);
        const viewBoxWidth = width * scaleFactor;
        const viewBoxHeight = height * scaleFactor;
        return (_jsx("svg", { width: width, height: height, viewBox: `-${viewBoxWidth / 2} -${viewBoxHeight / 2} ${viewBoxWidth} ${viewBoxHeight}`, children: _jsx("g", { children: words.map(w => (_jsx("text", { fontSize: `${w.size}px`, fontWeight: w.weight, fontFamily: w.font, fill: colorFn(encoder.channels.color.getValueFromDatum(w), sliceId), textAnchor: "middle", transform: `translate(${w.x}, ${w.y}) rotate(${w.rotate})`, children: w.text }, w.text))) }) }));
    }
}
WordCloud.defaultProps = defaultProps;
export default withTheme(WordCloud);
//# sourceMappingURL=WordCloud.js.map