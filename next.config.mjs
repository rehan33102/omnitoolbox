/** @type {import('next').NextConfig} */
const csp = [
  "default-src 'self'",
  // Next.js ships inline bootstrapping scripts; keep unsafe-inline for scripts
  // (no unsafe-eval in production builds).
  // 'wasm-unsafe-eval' is required for the on-device Piper TTS (ONNX Runtime
  // Web compiles WebAssembly in the browser). It permits WASM compilation
  // only — it does NOT allow general eval().
  "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' https://www.youtube.com https://s.ytimg.com https://pagead2.googlesyndication.com https://*.googlesyndication.com https://*.googleadservices.com https://*.doubleclick.net https://adservice.google.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  // Tools render user images / generated media via blob: and data: URLs.
  "img-src 'self' data: blob: https:",
  "media-src 'self' blob: data: https:",
  "connect-src 'self' https: wss:",
  "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://*.googlesyndication.com https://*.doubleclick.net https://www.google.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'self'",
  "form-action 'self'",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
  experimental: {
    serverActions: { bodySizeLimit: "2mb" },
    optimizePackageImports: ["lucide-react"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // geolocation=(self): the opt-in precise-location flow needs the
          // Geolocation API enabled. camera/mic stay disabled (never used).
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self), payment=(), usb=()" },
          { key: "Content-Security-Policy", value: csp },
        ],
      },
      {
        // The AI Voice Studio records voice samples in the browser — allow
        // the microphone on that page only (later rule wins for this key).
        source: "/ai-voiceover",
        headers: [
          { key: "Permissions-Policy", value: "camera=(), microphone=(self), geolocation=(self), payment=(), usb=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
