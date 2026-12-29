# Meeting note redirects

These pages keep [old links to TC39 meeting notes](https://github.com/tc39/notes/issues/7) working.

Each key in [meetings.json](meetings.json) is an original filename without `.html`. Its value is the page title.

[redirects.11tydata.js](redirects.11tydata.js) derives the destination in `tc39/notes` from the filename. For example, `2012-05_may-21` points to `meetings/2012-05/may-21.md`.

[The template](redirects.liquid) generates both the original `.html` URL and the version with a trailing slash.
