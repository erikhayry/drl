import { defineConfig } from "vite"

export default defineConfig({
	// Scan only the app's entry. Without this, Vite's dependency scan also
	// crawls the vendored repos/ and fails on their imports.
	optimizeDeps: { entries: ["index.html"] }
})
