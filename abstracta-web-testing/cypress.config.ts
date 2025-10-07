import { defineConfig } from "cypress";
import createBundler from "@bahmutov/cypress-esbuild-preprocessor";
import { addCucumberPreprocessorPlugin } from "@badeball/cypress-cucumber-preprocessor";
import { createEsbuildPlugin } from "@badeball/cypress-cucumber-preprocessor/esbuild";

async function setupNodeEvents(
  on: Cypress.PluginEvents,
  config: Cypress.PluginConfigOptions
): Promise<Cypress.PluginConfigOptions> {
  await addCucumberPreprocessorPlugin(on, config);

  on(
    "file:preprocessor",
    createBundler({
      plugins: [createEsbuildPlugin(config)],
    })
  );
  return config;
}

export default defineConfig({
  viewportWidth: 1536,
  viewportHeight: 960,
  e2e: {
    setupNodeEvents,
    specPattern: "cypress/e2e/**/features/**/*.feature",
    env: {
      allowUncaughtException: true,
      BASE_URL: "https://opencart.abstracta.us/",
      PETSTORE_API_URL: "https://petstore.swagger.io/v2"
    }
  },
});
