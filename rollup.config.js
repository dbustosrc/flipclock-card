import { readFile } from "node:fs/promises";
import resolve from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser";
import typescript from "@rollup/plugin-typescript";

function inlineFont() {
  const suffix = "?inline";

  return {
    name: "inline-font",
    async resolveId(source, importer) {
      if (!source.endsWith(suffix)) {
        return null;
      }

      const resolved = await this.resolve(source.slice(0, -suffix.length), importer, {
        skipSelf: true,
      });
      return resolved ? `${resolved.id}${suffix}` : null;
    },
    async load(id) {
      if (!id.endsWith(suffix)) {
        return null;
      }

      const font = await readFile(id.slice(0, -suffix.length));
      const dataUrl = `data:font/woff2;base64,${font.toString("base64")}`;
      return `export default ${JSON.stringify(dataUrl)};`;
    },
  };
}

export default {
  input: "src/index.ts",
  output: {
    file: "dist/flipclock-card.js",
    format: "es",
    sourcemap: false,
  },
  plugins: [
    inlineFont(),
    resolve(),
    typescript({ tsconfig: "./tsconfig.json" }),
    terser({
      format: {
        comments: false,
      },
    }),
  ],
};
