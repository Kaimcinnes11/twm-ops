import { defineConfig } from "vitest/config";
import path from "path";

// Lean: these tests are pure logic against a stubbed client — no jsdom, no
// react, no setup file. Only the `@` alias (for `@/integrations/supabase/types`)
// is needed.
export default defineConfig({
  test: {
    include: ["src/**/*.{test,spec}.ts"],
  },
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
});
