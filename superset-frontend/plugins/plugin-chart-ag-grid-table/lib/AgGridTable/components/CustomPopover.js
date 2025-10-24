import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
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
import { useEffect, useRef, useState, cloneElement } from 'react';
import { PopoverContainer, PopoverWrapper } from '../../styles';
const CustomPopover = ({ content, children, isOpen, onClose, }) => {
    const [position, setPosition] = useState({ top: 0, left: 0 });
    const triggerRef = useRef(null);
    const popoverRef = useRef(null);
    useEffect(() => {
        const updatePosition = () => {
            const rect = triggerRef.current?.getBoundingClientRect();
            if (rect) {
                const popoverWidth = popoverRef.current?.offsetWidth || 200;
                const windowWidth = window.innerWidth;
                const rightEdgePosition = rect.left + 10 + 160 + popoverWidth;
                // Check if popover would spill out of the window
                const shouldUseOffset = rightEdgePosition <= windowWidth;
                setPosition({
                    top: rect.bottom + 8,
                    left: Math.max(0, rect.right -
                        (popoverRef.current?.offsetWidth || 0) +
                        (shouldUseOffset ? 170 : 0)),
                });
            }
        };
        if (isOpen) {
            updatePosition();
            document.addEventListener('mousedown', handleClickOutside);
            window.addEventListener('scroll', updatePosition);
            window.addEventListener('resize', updatePosition);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            window.removeEventListener('scroll', updatePosition);
            window.removeEventListener('resize', updatePosition);
        };
    }, [isOpen]);
    const handleClickOutside = (event) => {
        if (popoverRef.current &&
            !popoverRef.current.contains(event.target) &&
            !triggerRef.current?.contains(event.target)) {
            onClose();
        }
    };
    return (_jsxs(PopoverWrapper, { children: [cloneElement(children, { ref: triggerRef }), isOpen && (_jsx(PopoverContainer, { ref: popoverRef, style: {
                    top: `${position.top}px`,
                    left: `${position.left}px`,
                }, children: content }))] }));
};
export default CustomPopover;
//# sourceMappingURL=CustomPopover.js.map