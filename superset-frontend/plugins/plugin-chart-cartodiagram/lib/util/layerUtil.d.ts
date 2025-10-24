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
import TileLayer from 'ol/layer/Tile';
import TileWMS from 'ol/source/TileWMS';
import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';
import XyzSource from 'ol/source/XYZ';
import { WmsLayerConf, WfsLayerConf, LayerConf, XyzLayerConf } from '../types';
/**
 * Create a WMS layer.
 *
 * @param wmsLayerConf The layer configuration
 *
 * @returns The created WMS layer
 */
export declare const createWmsLayer: (wmsLayerConf: WmsLayerConf) => TileLayer<TileWMS>;
/**
 * Create a XYZ layer.
 *
 * @param xyzLayerConf The layer configuration
 *
 * @returns The created XYZ layer
 */
export declare const createXyzLayer: (xyzLayerConf: XyzLayerConf) => TileLayer<XyzSource>;
/**
 * Create a WFS layer.
 *
 * @param wfsLayerConf The layer configuration
 *
 * @returns The created WFS layer
 */
export declare const createWfsLayer: (wfsLayerConf: WfsLayerConf) => Promise<VectorLayer<VectorSource<import("ol/geom").Geometry>> | undefined>;
/**
 * Create a layer instance with the provided configuration.
 *
 * @param layerConf The layer configuration
 *
 * @returns The created layer
 */
export declare const createLayer: (layerConf: LayerConf) => Promise<TileLayer<TileWMS> | TileLayer<XyzSource> | VectorLayer<VectorSource<import("ol/geom").Geometry>> | undefined>;
//# sourceMappingURL=layerUtil.d.ts.map