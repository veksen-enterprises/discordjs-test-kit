import { resolve } from "node:path";
import { defineEcConfig } from "@astrojs/starlight/expressive-code";
import ecTwoSlash from "expressive-code-twoslash";

export default defineEcConfig({
  defaultProps: { wrap: true },
  plugins: [
    // Hover types in the code samples that carry the twoslash meta (every <Sample>). A sample that
    // doesn't typecheck fails the build.
    ecTwoSlash({
      tsConfigPath: "../tsconfig.json",
      twoslashOptions: {
        compilerOptions: {
          module: 99, // ESNext
          moduleResolution: 100, // Bundler
          strict: true,
          noUncheckedIndexedAccess: true,
          skipLibCheck: true,
          // Samples import the package by name; resolve it to the source the tests run. The build
          // runs from site/.
          paths: {
            "discordjs-test-kit": [resolve(process.cwd(), "../src/index.ts")],
          },
        },
      },
    }),
  ],
});
