import type { Config } from "stylelint";

export default {
  extends: ["stylelint-config-standard-scss", "stylelint-config-recess-order"],
  reportNeedlessDisables: true,
  rules: {
    "scss/at-mixin-no-risky-nesting-selector": true,
    "scss/at-use-no-redundant-alias": true,
    "scss/at-use-no-unnamespaced": true,
    "scss/declaration-property-value-no-unknown": true,
    "scss/function-no-missing-interpolation-in-custom-property": true,
    "scss/function-no-unknown": true,
    "scss/no-duplicate-dollar-variables": true,
    "scss/no-duplicate-load-rules": true,
    "scss/no-unused-private-members": true,
    "scss/selector-no-invalid": true,
    "scss/selector-no-redundant-nesting-selector": true,
  },
} satisfies Config;
