interface ImportMetaEnv {
  /** 카카오 디벨로퍼스 앱의 REST API 키 */
  readonly VITE_KAKAO_REST_API_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
