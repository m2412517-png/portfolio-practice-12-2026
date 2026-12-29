import { defineConfig } from "vite";

// В исходниках оставляем defer для открытия файла прямо из VS Code.
export default defineConfig({
    base: "./",
    build: { assetsInlineLimit: 0 },
    plugins: [{
        name: "script-module",
        transformIndexHtml: {
            order: "pre",
            handler(html) {
                return html.replace("<script src=", '<script type="module" src=').replace(" defer></script>", "></script>");
            }
        }
    }]
});
