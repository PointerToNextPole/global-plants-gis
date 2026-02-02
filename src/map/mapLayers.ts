import WebGLTileLayer from 'ol/layer/WebGLTile'
import { XYZ } from 'ol/source'

export function createMapLayers() {
  return [
    new WebGLTileLayer({
      // 地形晕渲
      source: new XYZ({
        url: `http://t0.tianditu.gov.cn/ter_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=ter&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=${import.meta.env.VITE_MAP_TK}`,
      }),
    }),
    // 地形注记
    new WebGLTileLayer({
      source: new XYZ({
        url: `http://t0.tianditu.gov.cn/cta_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=cta&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=${import.meta.env.VITE_MAP_TK}`,
      }),
    }),
  ]
}
