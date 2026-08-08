export default {
  extends: ["stylelint-config-standard"],
  ignoreFiles: ["**/dist/**", "**/coverage/**", ".tools/**"],
  rules: {
    "custom-property-pattern": "^ui-[a-z0-9-]+$",
    "selector-class-pattern": "^ui-[a-z0-9_-]+$",
  },
};
