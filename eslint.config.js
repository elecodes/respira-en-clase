import js from "@eslint/js";
import tseslint from "typescript-eslint";
export default tseslint.config(
  { ignores: [".tmp", "dist", "dist-trial", "site", "public", "node_modules", "playwright-report", "test-results"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    // Regla de capas: domain no conoce ni el DOM ni infra ni ui (ver ADR-0003)
    files: ["src/domain/**/*.ts"],
    rules: { "no-restricted-imports": ["error", { patterns: ["**/infra/*", "**/ui/*", "**/app/*"] }] },
  },
  {
    // Seguridad: nada de HTML dinámico ni eval (ver SECURITY.md)
    files: ["src/**/*.ts"],
    rules: {
      "no-eval": "error", "no-implied-eval": "error", "no-new-func": "error",
      "no-restricted-properties": ["error",
        { object: "document", property: "write", message: "Prohibido (OWASP A03)." }],
      "no-restricted-syntax": ["error",
        { selector: "AssignmentExpression[left.property.name='innerHTML']", message: "Usa textContent o createElement (SECURITY.md)." },
        { selector: "AssignmentExpression[left.property.name='outerHTML']", message: "Usa textContent o createElement (SECURITY.md)." }],
    },
  }
);
