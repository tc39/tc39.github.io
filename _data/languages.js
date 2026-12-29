import site from "./site.json" with { type: "json" };

const language = (id, title) => ({
  id,
  title,
  url: id === site.default_lang ? "/" : `/${id}/`,
});

export default [
  language("en", "English"),
  language("de", "Deutsch"),
  language("zh-Hans", "简体中文"),
  language("ja", "日本語"),
  language("ru", "Русский"),
  language("uk", "Українська"),
  language("fr", "Français"),
];
