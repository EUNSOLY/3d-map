### ✨ nextjs + typescript + cesium + resium 환경 구성

1.  nextjs + typescript + cesium + resium
    [리슘](https://resium.reearth.io/installation)

2.  next.config 설정 [참고자료](https://nextjs.org/docs/architecture/nextjs-compiler?utm_source=chatgpt.com#modularize-imports)

    기존 webpack 설정

    ```
    const webpack = require('webpack');
        module.exports = {
        reactStrictMode: true,
        webpack: config => {
            config.plugins.push(
            new webpack.DefinePlugin({
                CESIUM_BASE_URL: JSON.stringify('cesium'),
            }),
            );
            return config;
        }
    }
    ```

    tubopack 설정

    ```
       module.exports = {
          compiler: {
              define: {
                  CESIUM_BASE_URL: 'cesium
                  '},
              },
         }
    ```

3.  라이브러리 설치

    ```
    pnpm add cesium resium
    ```

4.  세슘 관련 리소스 public으로 copy

        {
        "scripts": {
            "postinstall": "symlink-dir node_modules/cesium/Build/Cesium public/cesium"
        }
        }

        // 실제 사용
        - pnpm-store가 프로젝트가 있는 폴더의 최상위구조로 설치되는 상황이였어서 심볼릭을 사용하면 루트 경로로 public 생성후 카피되는 이슈가 있어 직접카피나는 cpx사용
        pnpm-store 경로를 지정한다면다른방식도 사용해볼 필요있음
        {
        "scripts": {
            "postinstall": "cpx \"node_modules/cesium/Build/Cesium/**/*\" public/cesium"
        }
        }

5.  .gitignore 등록
    /public/cesium

6.  스타일 link head 내 등록

    - 방법1. (layout.tsx)

      ```
          export default function RootLayout({
          children,
          }: Readonly<{
          children: React.ReactNode;
          }>) {
          return (
              <html lang="en">
              <head>
                  <link rel="stylesheet" href="cesium/Widgets/widgets.css" />
              </head>
              <body
                  className={`${geistSans.variable} ${geistMono.variable} antialiased`}
              >
                  {children}
              </body>
              </html>
          );
          }
      ```

    - 방법2. (page.tsx)

      ```
            import Head from "next/head";

            export default function Home() {
            return (
                <>
                <Head>
                    <link rel="stylesheet" href="cesium/Widgets/widgets.css" />
                </Head>

                </>
            );
            }

      ```

7.  클라이언트 컴포넌트 생성

    - full로 할경우 화면 다참

    ```
    "use client";

    import { Viewer } from "resium";

    function CesiumViewer() {
    return <Viewer full  />;
    }

    export default CesiumViewer;

    ```

8.  화면에 로드

    - dynamic import를 사용한 이유 세슘은 브라우저 호환 라이브러리로 서버에서 굳이 렌더링 할 필요가 없기 때문에 ssr 비활성화로 import 진행

    ```
    import dynamic from "next/dynamic";

    const CesiumViewer = dynamic(() => import("./components/cesium-viewer"), {
    ssr: !!false,
    });

    export default function Home() {
    return (
        <div className="">
        <CesiumViewer />
        </div>
    );
    }

    ```

9.  실행 pnpm dev

### 오류 발생

- An error occurred while rendering. Rendering has stopped.

> 네트워크 확인하다보면 아래 이미지처럼 오류가 엄청남 네트워크에서 살펴보니 요청URL이 이상하닷
> ![alt text](./readme/image1.png)

> http://localhost:3000/%22cesium%22/Assets/approximateTerrainHeights.json> (%)특수문자가 껴있는거 발견 왜이런걸까?
> JSON.stringify를 사용해서 config 경로 설정을 했는데 "" 문자열까지 1개의 단어로 봐서 URL 인코딩을 통해 변환하는것 그래서 그냥 JSON.stringify 사용안하고 적용했더니 오류 해결됬다

# --------
