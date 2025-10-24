"use client";

import {
  Viewer,
  Entity,
  PointGraphics,
  EntityDescription,
  ViewerProps,
} from "resium";
import { Cartesian3, createWorldTerrainAsync } from "cesium";
// const viewerOptions: ViewerProps = {
//     timeline: false, // 하단 타임라인 바 숨김
//     animation: false, // 하단 애니메이션 컨트롤 숨김
//     fullscreenButton: false, // 전체화면 버튼 숨김
//     homeButton: false, // 홈 버튼 숨김
//     sceneModePicker: false, // 2D/3D 전환 버튼 숨김
//     baseLayerPicker: false, // 배경 레이어 선택 숨김
//     geocoder: false, // 검색 박스 숨김
//     navigationHelpButton: false, // 네비게이션 도움말 숨김
//     full: true,
// };
/// 오렌지
const viewerOptions: ViewerProps = {
  timeline: false,
  animation: false,
  fullscreenButton: false,
  homeButton: false,
  sceneModePicker: false,
  baseLayerPicker: false,
  geocoder: false,
  navigationHelpButton: false,
  full: true,
};

const position = Cartesian3.fromDegrees(127.318948, 36.384925);
const pointGraphics = { pixelSize: 10 };

// const terrainProvider = createWorldTerrainAsync({
//   requestWaterMask: false,
//   requestVertexNormals: false,
// });
//
function CesiumViewer() {
  return (
    <Viewer {...viewerOptions}>
      <Entity position={position} point={pointGraphics}></Entity>
    </Viewer>
  );
}

export default CesiumViewer;
