const nextJest = require("next/jest");

const createJestConfig = nextJest({
  dir: "./",
});

const customJestConfig = {
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  moduleNameMapper: {
    "^@/context/(.*)$": "<rootDir>/context/$1",
    "^@/hooks/(.*)$": "<rootDir>/hooks/$1",
    "^@/services/(.*)$": "<rootDir>/services/$1",
    "^@/styles/(.*)$": "<rootDir>/app/styles/$1",
    "^@/ui/(.*)$": "<rootDir>/app/ui/$1",
    "^@/utils/(.*)$": "<rootDir>/utils/$1",
    "^@/app/(.*)$": "<rootDir>/app/$1",
  },
  testEnvironment: "jsdom",
};

module.exports = createJestConfig(customJestConfig);
