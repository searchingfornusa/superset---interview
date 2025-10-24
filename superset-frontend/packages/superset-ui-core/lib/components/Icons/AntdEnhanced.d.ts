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
import { FC } from 'react';
import { IconType } from './types';
declare const AntdIcons: {
    readonly AlignCenterOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly AlignLeftOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly AlignRightOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly ApartmentOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly AppstoreOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly AreaChartOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly ArrowRightOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly ArrowsAltOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly BarChartOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly BgColorsOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly BellOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly BookOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly BugOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly BulbOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly CalculatorOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly CaretUpOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly CaretDownOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly CaretLeftOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly CaretRightOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly CaretRightFilled: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly CalendarOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly CheckOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly CheckCircleOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly CheckCircleFilled: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly CheckSquareOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly ClearOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly CloseOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly CloseCircleOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly ClockCircleOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly ColumnHeightOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly ColumnWidthOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly CommentOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly ConsoleSqlOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly CopyOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly DashboardOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly DatabaseOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly DeleteFilled: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly DownSquareOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly DeleteOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly DownOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly DownloadOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly EditOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly EllipsisOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly ExclamationCircleOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly ExclamationCircleFilled: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly ExpandOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly EyeOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly EyeInvisibleOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly FacebookOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly FallOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly FieldNumberOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly FieldTimeOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly FileImageOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly FileMarkdownOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly FileOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly FileTextOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly FireOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly FormOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly FullscreenExitOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly FullscreenOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly FundProjectionScreenOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly FunctionOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly GithubOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly GoogleOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly HighlightOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly InfoCircleOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly InfoCircleFilled: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly InsertRowAboveOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly InsertRowBelowOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly LineChartOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly LineOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly LinkOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly LoadingOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly LoginOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly MailOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly MenuOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly MenuFoldOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly MenuUnfoldOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly MinusCircleOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly MonitorOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly MoonOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly MoreOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly OrderedListOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly PieChartOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly PicCenterOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly PlusCircleOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly PlusOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly ProfileOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly ReloadOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly QuestionCircleOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly RightOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly SaveOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly SearchOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly SettingOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly ShareAltOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly SunOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly StarOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly StarFilled: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly StopOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly SyncOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly TagOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly TagsOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly TableOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly LockOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly UploadOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly UnlockOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly UpOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly UserAddOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly UsergroupAddOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly UserOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly VerticalAlignBottomOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly VerticalAlignTopOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly VerticalLeftOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly VerticalRightOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly NumberOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly ThunderboltOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly FilterOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly FontColorsOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly UnorderedListOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly WarningOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly SortAscendingOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly KeyOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly DesktopOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly FormatPainterOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly ExportOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly CompressOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    readonly HistoryOutlined: import("react").ForwardRefExoticComponent<Omit<import("@ant-design/icons/lib/components/AntdIcon").AntdIconProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
};
type AntdIconNames = keyof typeof AntdIcons;
export declare const antdEnhancedIcons: Record<AntdIconNames, FC<IconType>>;
export {};
//# sourceMappingURL=AntdEnhanced.d.ts.map