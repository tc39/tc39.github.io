import type { Config } from "stylelint";

export default {
  extends: ["stylelint-config-standard-scss", "stylelint-config-recess-order"],
  rules: {
    "scss/function-no-missing-interpolation-in-custom-property": true,
    "scss/selector-no-invalid": true,
  },
} satisfies Config;
