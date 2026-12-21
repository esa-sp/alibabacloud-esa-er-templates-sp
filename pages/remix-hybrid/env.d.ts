/// <reference types="@remix-run/node" />
/// <reference types="vite/client" />

declare module '@remix-run/node' {
  interface Future {
    v3_singleFetch: true;
  }
}

declare global {
  const __BUILD_TIME__: string;
  const __BUILD_ID__: string;
}

export {};
