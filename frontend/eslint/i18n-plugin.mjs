/**
 * Local ESLint plugin: "i18n/no-untranslated-text".
 *
 * Reports text written directly in JSX on the public site, which must go through the i18n
 * system instead (docs/frontend.md § 6, "Translations"):
 *
 *   <Text>Testo</Text>                  ✗  →  <Text>{t("section.text")}</Text>
 *   <Text>{"Testo"}</Text>              ✗
 *   <Image alt="Foto della scuola" />   ✗  →  alt={t("section.photoAlt")}
 *
 * Text with no letters (numbers, punctuation, symbols such as "·" or "©") is allowed.
 * Which files the rule applies to is set in eslint.config.mjs.
 */

/** Props whose value is shown to (or read out for) the visitor. */
const TEXT_PROPS = new Set(["alt", "aria-label", "description", "label", "placeholder", "title"]);

const LETTER = /\p{L}/u;

const hasLetters = (text) => LETTER.test(text);

/** The visible text of a string literal or of a template literal's static parts. */
function staticText(node) {
  if (!node) return null;
  if (node.type === "Literal" && typeof node.value === "string") return node.value;
  if (node.type === "TemplateLiteral") return node.quasis.map((q) => q.value.cooked).join(" ");
  return null;
}

const shorten = (text) => {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length > 40 ? `${clean.slice(0, 40)}…` : clean;
};

/** @type {import("eslint").Rule.RuleModule} */
const noUntranslatedText = {
  meta: {
    type: "problem",
    docs: { description: "Require JSX text on the public site to come from i18n translations" },
    schema: [],
    messages: {
      untranslated:
        'Untranslated text "{{text}}": create an i18n translation for this text in src/i18n/translations/*.yml and use t("…").',
    },
  },
  create(context) {
    const report = (node, text) =>
      context.report({ node, messageId: "untranslated", data: { text: shorten(text) } });

    const isChild = (node) =>
      node.parent?.type === "JSXElement" || node.parent?.type === "JSXFragment";

    return {
      JSXText(node) {
        if (hasLetters(node.value)) report(node, node.value);
      },
      JSXExpressionContainer(node) {
        if (!isChild(node)) return;
        const text = staticText(node.expression);
        if (text !== null && hasLetters(text)) report(node, text);
      },
      JSXAttribute(node) {
        if (node.name.type !== "JSXIdentifier" || !TEXT_PROPS.has(node.name.name)) return;
        const value =
          node.value?.type === "JSXExpressionContainer" ? node.value.expression : node.value;
        const text = staticText(value);
        if (text !== null && hasLetters(text)) report(node, text);
      },
    };
  },
};

const plugin = {
  meta: { name: "i18n" },
  rules: { "no-untranslated-text": noUntranslatedText },
};

export default plugin;
