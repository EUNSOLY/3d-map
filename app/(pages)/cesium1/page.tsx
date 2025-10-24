import dynamic from "next/dynamic";

const CesiumViewer = dynamic(() => import("../../components/cesium-viewer"), {
  ssr: !!false,
});

export default function Cesium1() {
  return (
    <div className="border-2 border-amber-600">
      <CesiumViewer />
    </div>
  );
}
