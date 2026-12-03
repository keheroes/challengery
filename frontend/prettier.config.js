// @ts-check

/** @type {import("prettier").Config & import("@ianvs/prettier-plugin-sort-imports").PluginConfig} */
const config = {
    // ── Základní formát ────────────────────────────────────────────────
    printWidth: 100, // max. délka řádku (výchozí 80 je na React/TS dost málo)
    tabWidth: 2, // odsazení 2 mezery
    useTabs: false,
    semi: true, // středníky na konci příkazů
    singleQuote: false, // "dvojité" uvozovky (jako v tvém příkladu importu)
    jsxSingleQuote: false, // v JSX atributech taky dvojité
    trailingComma: "all", // čárka za posledním prvkem → čistší git diffy
    bracketSpacing: true, // { a, b } místo {a, b}
    arrowParens: "always", // (x) => x místo x => x
    endOfLine: "lf", // jednotné konce řádků (Windows × Linux/Mac)

    // ── Řazení importů ─────────────────────────────────────────────────
    plugins: ["@ianvs/prettier-plugin-sort-imports"],
    // Skupiny shora dolů; "" = prázdný řádek mezi skupinami.
    importOrder: [
        "<BUILTIN_MODULES>", // node:fs, node:path...
        "<THIRD_PARTY_MODULES>", // react, @tanstack/..., zod...
        "",
        "^@/(.*)$", // naše aliasové importy @/features/...
        "",
        "^[./]", // zbylé relativní (např. ./styles.css)
    ],
    // Umí správně zpracovat `import { type X }` (TS 5+ syntaxe)
    importOrderTypeScriptVersion: "5.0.0",
};

export default config;