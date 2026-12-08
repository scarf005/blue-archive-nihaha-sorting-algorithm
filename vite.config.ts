import { defineConfig } from "vite-plus"
import vue from "@vitejs/plugin-vue"

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  fmt: { semi: false, proseWrap: "preserve" },
  lint: { options: { typeAware: true, typeCheck: true } },
  test: { include: ["src/**/*_test.ts"] },
  staged: { "*": "vp check --no-error-on-unmatched-pattern" },
})
