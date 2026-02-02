import 'ol/ol.css'
import { Map, View } from 'ol'
import { fromLonLat } from 'ol/proj'
import { createMapLayers } from './mapLayers'

export async function initMap(container: HTMLElement) {
  new Map({
    target: container,
    // layers 是一个数组，从下往上一层一层往上铺，每一层都是一个对象；最底层的叫底图，在这里应该是地图
    // 层的类型：使用最多的有两种 1. Tile（瓦片） 2. Vector（向量）
    layers: [
      ...createMapLayers(), // 也可以通过获取 new Map() 返回的示例 map，通过 map.addLayer() 方法添加图层
    ],
    // 视图，控制地图的中心点、缩放级别等
    view: new View({
      center: fromLonLat([116.4247, 39.9056]), // 用的墨卡托投影坐标
      zoom: 6, // 缩放级别
      minZoom: 1,
      maxZoom: 13, // 天地图最大的倍率是 17，但是 17 只在国内有，在国外是空的，没有瓦片；国外精细的瓦片图大部分到 13
    }),
  })
}
