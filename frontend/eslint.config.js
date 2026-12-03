// @ts-check
import js from "@eslint/js";
import prettierConfig from "eslint-config-prettier";
import noRelativeImportPaths from "eslint-plugin-no-relative-import-paths";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig([
    // ── Co se nelintuje vůbec ──────────────────────────────────────────
    // dist = build výstup, coverage = výstup testů
    globalIgnores(["dist", "coverage", "node_modules"]),

    // ── Hlavní konfigurace pro všechny TS/TSX soubory ──────────────────
    {
        files: ["**/*.{ts,tsx}"],

        extends: [
            // Základní doporučená JS pravidla (no-undef, no-unreachable, ...)
            js.configs.recommended,

            // TS pravidla VČETNĚ typové kontroly ("TypeChecked") – odhalí např.
            // zapomenutý await, volání funkce na `any`, Promise v if podmínce.
            // Je o něco pomalejší, ale tohle je dnes doporučená varianta.
            // Přísnější alternativa: tseslint.configs.strictTypeChecked
            tseslint.configs.recommendedTypeChecked,

            // Pravidla hooků: rules-of-hooks (error), exhaustive-deps (warn)
            reactHooks.configs.flat.recommended,

            // Varuje, když soubor s komponentou exportuje i něco jiného –
            // to by rozbilo Fast Refresh (HMR) ve Vite.
            reactRefresh.configs.vite,
        ],

        languageOptions: {
            ecmaVersion: "latest",
            globals: globals.browser, // kód běží v prohlížeči
            parserOptions: {
                // Typová kontrola: typescript-eslint si sám najde správný
                // tsconfig (app / node) pro každý soubor.
                projectService: true,
                tsconfigRootDir: import.meta.dirname,
            },
        },

        rules: {
            // Nepoužité proměnné = chyba, ale `_neco` je povolené
            // (užitečné pro záměrně ignorované parametry).
            "@typescript-eslint/no-unused-vars": [
                "error",
                { argsIgnorePattern: "^_", varsIgnorePattern: "^_", caughtErrorsIgnorePattern: "^_" },
            ],

            // Typy importuj přes `import type { X }` – autofix to opraví sám.
            // Ladí s "verbatimModuleSyntax", které má Vite šablona zapnuté.
            "@typescript-eslint/consistent-type-imports": [
                "error",
                { prefer: "type-imports", fixStyle: "inline-type-imports" },
            ],

            // Zapomenutý console.log projde, ale bude vidět jako warning.
            "no-console": ["warn", { allow: ["warn", "error"] }],
        },
    },

    // ── Aliasové importy jen pro zdrojáky v src/ ───────────────────────
    {
        files: ["src/**/*.{ts,tsx}"],
        plugins: { "no-relative-import-paths": noRelativeImportPaths },
        rules: {
            // `../../types/challenge` → `@/features/challenges/types/challenge`
            // Opravuje se automaticky přes `eslint --fix` / při uložení.
            "no-relative-import-paths/no-relative-import-paths": [
                "error",
                {
                    rootDir: "src", // od této složky se počítá cesta
                    prefix: "@", // co se dá na začátek → "@/..."
                    allowSameFolder: false, // i `./x` přepíše na alias
                    // allowSameFolder: true → `./Button` z vedlejšího souboru
                    // zůstane relativní (méně striktní varianta)
                },
            ],
        },
    },

    // ── Konfigurační soubory v JS (např. tento) bez typové kontroly ────
    {
        files: ["**/*.{js,mjs,cjs}"],
        extends: [tseslint.configs.disableTypeChecked],
    },

    // ── VŽDY NA KONCI: vypne pravidla, která řeší formátování ──────────
    // Formátování je práce Prettieru, ESLint hlídá jen logiku/kvalitu.
    prettierConfig,
]);