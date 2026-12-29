# Translation Guidelines

The translation of the TC39 web page aims to make the work of TC39 more accessible to people whose native language may not be english. For this, we are working with the community to get basic information about upcoming language features into their language.

## Adding a translation of a feature

Find the proposal in the [TC39 dataset](https://tc39.es/dataset/proposals.json). The site lists proposals whose `stage` is `3`.

Use the proposal's `id` as the key in your language's `stage3.json`. Add a translated `title`, a `description`, or both. See the [Japanese translation](ja/stage3.json) for an example. Leave untranslated fields out so the site can use the current English text from the dataset.

Open a pull request and ask a reviewer to check your translation.

## Adding support for a new language

Copy the [English directory](en/) and name the copy after the [BCP 47 language tag](https://www.unicode.org/reports/tr35/tr35.html#Canonical_Unicode_Locale_Identifiers). Use a language code without a region where possible. Rename `en.11tydata.js` to match the directory and update `lang` and `locale` in that file.

Translate the text in the JSON files. In `intro.json`, place `{ecma}` where the linked Ecma International logo belongs in the membership sentence.

With that finished, add your language to the [language file](_data/languages.json) of the site. You will need a reviewer to proof read your translations, and request a review from @codehag to make sure everything looks right.

## Active reviewers

To land your changes, you can request reviews from the following active reviewers:

### For New Languages:

- [@codehag](https://github.com/codehag)

### German Translation:

- ...

### Japanese Translation:

- [@smorimoto](https://github.com/smorimoto)

### Russian Translation:

- [@chicoxyzzy](https://github.com/chicoxyzzy)

### Simplified Chinese Translation:

- ...
