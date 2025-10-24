import { jsx as _jsx } from "@emotion/react/jsx-runtime";
/**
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
import { useEffect, useRef, useState } from 'react';
import TransparentIcon from './svgs/transparent.svg';
import { BaseIconComponent } from './BaseIcon';
const AsyncIcon = (props) => {
    const [, setLoaded] = useState(false);
    const ImportedSVG = useRef();
    const { fileName, customIcons, iconSize, iconColor, viewBox, ...restProps } = props;
    useEffect(() => {
        let cancelled = false;
        async function importIcon() {
            ImportedSVG.current = (await import(`!!@svgr/webpack!src/assets/images/icons/${fileName}.svg`)).default;
            if (!cancelled) {
                setLoaded(true);
            }
        }
        importIcon();
        return () => {
            cancelled = true;
        };
    }, [fileName, ImportedSVG]);
    return (_jsx(BaseIconComponent, { component: ImportedSVG.current || TransparentIcon, fileName: fileName, customIcons: customIcons, iconSize: iconSize, iconColor: iconColor, viewBox: viewBox, ...restProps }));
};
export default AsyncIcon;
//# sourceMappingURL=AsyncIcon.js.map