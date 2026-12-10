import { resolve } from "node:path";
import { defineEcConfig } from "@astrojs/starlight/expressive-code";
import ecTwoSlash from "expressive-code-twoslash";

// How TypeScript's hover text starts for a variable, a parameter or an object literal's key.
const local = /^(const |let |var |\(parameter\) |\(property\) )/;

export default defineEcConfig({
  defaultProps: { wrap: true },
  plugins: [
    // Hover types in the code samples that carry the twoslash meta (every <Sample>). A sample that
    // doesn't typecheck fails the build.
    ecTwoSlash({
      tsConfigPath: "../tsconfig.json",
      twoslashOptions: {
        // No hovers on locals, parameters and object keys: they repeat what the line already
        // says, and they tripled a recipe page's HTML. API names keep theirs, documented or not
        // (interaction.reply has no docs in discord.js's typings).
        filterNode: (node) =>
          node.type !== "hover" || Boolean(node.docs) || !local.test(node.text),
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
