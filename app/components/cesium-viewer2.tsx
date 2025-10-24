"use client";

import {
  ClockViewModel,
  Ellipsoid,
  GeographicProjection,
  MapMode2D,
  SceneMode,
} from "cesium";
import {
  Viewer,
  ViewerProps,
  Cesium3DTileset,
  Globe,
  ImageryLayer,
} from "resium";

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

const viewerOptions: ViewerProps = {
  // ============================================
  // 🎨 UI 위젯 옵션 (기본 컨트롤)
  // ============================================
  animation: false, // 하단 애니메이션 재생 컨트롤 (재생/일시정지/속도)
  timeline: false, // 하단 타임라인 바 (시간 슬라이더)
  fullscreenButton: false, // 전체화면 버튼
  vrButton: false, // VR 모드 버튼 (기본값: false)
  homeButton: false, // 홈 버튼 (초기 뷰로 리셋)
  navigationHelpButton: false, // 네비게이션 도움말 버튼 (마우스/터치 조작법)
  navigationInstructionsInitiallyVisible: false, // 네비게이션 도움말이 처음부터 보일지 여부

  // ============================================
  // 🗺️ 지도 관련 위젯
  // ============================================
  baseLayerPicker: false, // 배경 레이어 선택 위젯 (위성/지도 전환)
  geocoder: false, // 검색 박스 (장소 검색) - boolean | GeocoderService[]
  sceneModePicker: false, // 2D/3D/Columbus View 전환 버튼
  projectionPicker: false, // 투영법 선택 위젯

  // ============================================
  // ℹ️ 정보 표시
  // ============================================
  infoBox: true, // 클릭 시 정보 박스 표시
  selectionIndicator: true, // 선택된 객체 표시 (초록색 테두리)
  // creditContainer: undefined, // 저작권 정보 표시 위치 (string | Element)
  // creditViewport: undefined, // 저작권 팝업 표시 위치 (string | Element)

  // ============================================
  // 🌍 지구/지형 옵션
  // ============================================
  // globe: undefined, // 지구본 객체 (false로 설정하면 지구 없이) - false | Globe
  // terrainProvider: undefined, // 지형 데이터 제공자 - TerrainProvider
  // imageryProvider: undefined, // 배경 이미지 제공자 (false면 기본 레이어 제거) - false | ImageryProvider
  // mapProjection: undefined, // 2D/Columbus View의 투영법 - MapProjection

  // ============================================
  // 🎬 장면/렌더링 옵션
  // ============================================
  // sceneMode: undefined, // 초기 화면 모드 - SceneMode (SCENE3D, SCENE2D, COLUMBUS_VIEW)
  scene3DOnly: false, // true면 3D만 렌더링 (GPU 메모리 절약)
  // mapMode2D: undefined, // 2D 모드 동작 - MapMode2D (INFINITE_SCROLL, ROTATE)

  // ============================================
  // ⚡ 성능 관련
  // ============================================
  useBrowserRecommendedResolution: true, // 브라우저 권장 해상도 사용 (devicePixelRatio 무시)
  // resolutionScale: undefined, // 렌더링 해상도 배율 (1.0 = 100%, 0.5 = 50%) - number
  requestRenderMode: false, // true면 필요할 때만 렌더링 (성능 향상, scene.requestRender() 수동 호출 필요)
  maximumRenderTimeChange: 0.0, // requestRenderMode가 true일 때, 이 시간(초) 이상 변경되면 자동 렌더링 - number
  // targetFrameRate: undefined, // 목표 FPS (프레임률 제한) - number
  msaaSamples: 4, // 안티앨리어싱 샘플 수 (1, 2, 4, 8) - 높을수록 부드럽지만 느림 - number

  // ============================================
  // 🎨 WebGL/렌더링 고급
  // ============================================
  // contextOptions: undefined, // WebGL context 생성 옵션 - ContextOptions
  depthPlaneEllipsoidOffset: 0.0, // 지구 표면 아래 렌더링 문제 해결용 (지하 시설 표시 시 조정) - number

  // ============================================
  // 💡 그림자/조명 옵션
  // ============================================
  shadows: false, // 그림자 활성화 (태양에 의한) - boolean
  // terrainShadows: undefined, // 지형 그림자 설정 - ShadowMode (DISABLED, ENABLED, CAST_ONLY, RECEIVE_ONLY)
  // skyBox: undefined, // 별이 그려진 하늘 박스 (false로 하면 태양/달도 없음) - false | SkyBox
  // skyAtmosphere: undefined, // 푸른 하늘과 대기 효과 (false로 끄기 가능) - false | SkyAtmosphere

  // ============================================
  // ⏰ 시간/애니메이션 옵션
  // ============================================
  shouldAnimate: false, // true면 시간이 자동으로 흐름 (애니메이션) - boolean
  // clockViewModel: undefined, // 시간 컨트롤 뷰모델 - ClockViewModel
  automaticallyTrackDataSourceClocks: true, // DataSource 추가 시 자동으로 그 시간 설정 따르기 - boolean
  // allowDataSourcesToSuspendAnimation: undefined, // DataSource가 애니메이션 일시 중지 가능 여부 - boolean

  // ============================================
  // 📊 데이터 옵션
  // ============================================
  // dataSources: undefined, // 데이터 소스 컬렉션 (KML, GeoJSON 등) - DataSourceCollection
  // clockTrackedDataSource: undefined, // 시계가 추적할 DataSource - DataSource

  // ============================================
  // 🎯 엔티티 추적 옵션
  // ============================================
  // selectedEntity: undefined, // 선택된 엔티티 - Entity
  // trackedEntity: undefined, // 카메라가 추적하는 엔티티 - Entity

  // ============================================
  // 🔄 렌더 루프 옵션
  // ============================================
  useDefaultRenderLoop: true, // 자동 렌더링 루프 사용 (false면 수동으로 viewer.render() 호출 필요) - boolean
  showRenderLoopErrors: true, // 렌더링 에러 발생 시 자동으로 에러 패널 표시 - boolean

  // ============================================
  // 🖱️ 인터랙션 옵션
  // ============================================
  blurActiveElementOnCanvasFocus: true, // 캔버스 클릭 시 활성 요소(input 등)의 포커스 해제 - boolean

  // ============================================
  // 🎯 투명도 옵션
  // ============================================
  orderIndependentTranslucency: true, // 순서 독립적 투명도 렌더링 (투명 객체 겹침 처리) - boolean

  // ============================================
  // 🖼️ 전체화면 옵션
  // ============================================
  // fullscreenElement: undefined, // 전체화면 버튼 클릭 시 전체화면으로 만들 요소 - string | Element

  // ============================================
  // 📋 배경 레이어 설정 (baseLayerPicker가 true일 때만 유효)
  // ============================================
  // selectedImageryProviderViewModel: undefined, // 초기 선택된 배경 이미지 - ProviderViewModel
  // imageryProviderViewModels: undefined, // 선택 가능한 배경 이미지 목록 - ProviderViewModel[]
  // selectedTerrainProviderViewModel: undefined, // 초기 선택된 지형 - ProviderViewModel
  // terrainProviderViewModels: undefined, // 선택 가능한 지형 목록 - ProviderViewModel[]

  // ============================================
  // 📡 이벤트 핸들러
  // ============================================
  // onSelectedEntityChange: (entity: Entity) => {
  //   // 선택된 엔티티가 변경될 때 호출
  //   console.log('선택된 엔티티:', entity);
  // },
  // onTrackedEntityChange: (entity: Entity) => {
  //   // 추적 중인 엔티티가 변경될 때 호출
  //   console.log('추적 중인 엔티티:', entity);
  // },
  e,
};
function CesiumViewer2() {
  return <Viewer {...viewerOptions}></Viewer>;
}

export default CesiumViewer2;
