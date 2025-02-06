const nextJest = require("next/jest");

const createJestConfig = nextJest({
  dir: "./",
});

const customJestConfig = {
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  moduleNameMapper: {
    "^@/context/(.*)$": "<rootDir>/app/context/$1",
    "^@/hooks/(.*)$": "<rootDir>/app/hooks/$1",
    "^@/services/(.*)$": "<rootDir>/app/services/$1",
    "^@/styles/(.*)$": "<rootDir>/app/styles/$1",
    "^@/ui/(.*)$": "<rootDir>/app/ui/$1",
    "^@/utils/(.*)$": "<rootDir>/app/utils/$1",
  },
  testEnvironment: "jsdom",
};

module.exports = createJestConfig(customJestConfig);
