module.exports = {
  root: true,
  env: {
    node: true,
  },
  extends: [
    "plugin:vue/vue3-essential",
    "eslint:recommended",
  ],
  parserOptions: {
    ecmaVersion: "latest",
  },
  rules: {
    "no-undef": "off",
    "no-unused-vars": "off",
    "vue/multi-word-component-names": "off",
    "vue/setup-compiler-macros": true
  },
};