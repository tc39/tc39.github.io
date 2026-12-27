import octicons from "@primer/octicons";
import { siBluesky, siMastodon, siMatrix } from "simple-icons";

const simpleIcon = ({ path }) => `<path d="${path}"/>`;

export default [
  {
    name: "Bluesky",
    href: "https://bsky.app/profile/tc39.es",
    icon: simpleIcon(siBluesky),
  },
  {
    name: "Discourse",
    href: "https://es.discourse.group",
    // The Discourse brand kit only provides full-colour marks.
    icon: octicons["comment-discussion"].heights[24].path,
  },
  {
    name: "GitHub",
    href: "https://github.com/tc39",
    // Simple Icons still uses the pre-2025 Invertocat.
    icon: octicons["mark-github"].heights[24].path,
  },
  {
    name: "Mastodon",
    href: "https://fosstodon.org/@TC39",
    rel: "me",
    icon: simpleIcon(siMastodon),
  },
  {
    name: "Matrix",
    href: "https://matrix.to/#/#tc39-space:matrix.org",
    icon: simpleIcon(siMatrix),
  },
];
