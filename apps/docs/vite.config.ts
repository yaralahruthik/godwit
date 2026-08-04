import { fileURLToPath } from "node:url";
import { defineConfig } from "vite-plus";

const page = (name: string) => fileURLToPath(new URL(name, import.meta.url));

export default defineConfig({
  server: { port: 5175 },
  build: {
    rollupOptions: {
      input: {
        index: page("index.html"),
        "getting-started": page("getting-started.html"),
        "task-states": page("task-states.html"),
      },
    },
  },
});
