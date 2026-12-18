import { defineConfig, type Plugin } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import path from "path"

// Even Hub review rejects bundles that reference network origins missing from
// app.json. even-toolkit's useGlasses lazy-imports its voice layer, which pulls
// in STT providers (OpenAI Whisper, Deepgram, Soniox). This app has no voice
// features, so the voice layer is replaced with a stub and those chunks are
// never emitted.
const VOICE_STUB = "\0even-toolkit-voice-stub"
function stripToolkitVoice(): Plugin {
  return {
    name: "strip-even-toolkit-voice",
    enforce: "pre",
    resolveId(source, importer) {
      if (importer?.includes("even-toolkit") && /voice\/voice-layer(\.js)?$/.test(source)) return VOICE_STUB
      return null
    },
    load(id) {
      if (id !== VOICE_STUB) return null
      return "export class VoiceLayer { constructor() { throw new Error('Voice is not available in this app') } }"
    },
  }
}

export default defineConfig({
  plugins: [stripToolkitVoice(), react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react-router", "@evenrealities/even_hub_sdk", "upng-js"],
  },
})
