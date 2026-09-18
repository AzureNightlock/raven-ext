import fs from "node:fs";

import {
  DATA_TYPES,
  SYMBOLS,
  SPECIAL_PROPERTIES,
  PROPERTIES,
  KEYWORDS,
  EVENTS,
  ARITHMETIC_OPERATORS,
  COMPARISON_OPERATORS,
  LOGICAL_OPERATORS,
  COMPOUND_ASSIGNMENT_OPERATORS,
} from "../types.js";

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function words(values) {
  return `\\b(?:${[...values].map(escapeRegex).join("|")})\\b`;
}

function operators(values) {
  return [...values]
    .sort((a, b) => b.length - a.length)
    .map(escapeRegex)
    .join("|");
}

const ALL_OPERATORS = new Set([
  "=",
  ...ARITHMETIC_OPERATORS,
  ...COMPARISON_OPERATORS,
  ...LOGICAL_OPERATORS,
  ...COMPOUND_ASSIGNMENT_OPERATORS,
]);

const grammar = {
  scopeName: "source.raven",

  patterns: [
    {
      name: "comment.line.double-slash.raven",
      match: "//.*$",
    },

    {
      name: "string.quoted.double.raven",
      begin: '"',
      end: '"',
    },

    {
      name: "constant.numeric.raven",
      match: "\\b\\d+(?:\\.\\d+)?\\b",
    },

    {
      name: "storage.type.raven",
      match: words(DATA_TYPES),
    },

    {
      name: "keyword.control.raven",
      match: words(KEYWORDS),
    },

    {
      name: "variable.other.property.raven",
      match: words(PROPERTIES),
    },

    {
      name: "variable.other.property.special.raven",
      match: words(SPECIAL_PROPERTIES),
    },

    {
      name: "support.function.event.raven",
      match: words(EVENTS),
    },

    {
      name: "keyword.operator.raven",
      match: operators(ALL_OPERATORS),
    },

    {
      name: "punctuation.raven",
      match: operators(
        new Set([...SYMBOLS].filter((symbol) => symbol !== "=")),
      ),
    },
  ],
};

fs.mkdirSync("./syntaxes", { recursive: true });

fs.writeFileSync(
  "./syntaxes/raven.tmLanguage.json",
  `${JSON.stringify(grammar, null, 2)}\n`,
);

console.log("generated syntaxes/raven.tmLanguage.json");
