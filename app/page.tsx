import dynamic from "next/dynamic";

const CesiumViewer2 = dynamic(() => import("./components/cesium-viewer2"), {
  ssr: !!false,
});

export default function Home() {
  return (
    <div className="border-2 border-red-500">{/* <CesiumViewer2 /> */}</div>
  );
}
