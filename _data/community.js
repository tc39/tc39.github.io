import octicons from "@primer/octicons";

export default [
  {
    name: "Bluesky",
    href: "https://bsky.app/profile/tc39.es",
    icon: octicons.broadcast.heights[24].path,
  },
  {
    name: "Discourse",
    href: "https://es.discourse.group",
    icon: octicons["comment-discussion"].heights[24].path,
  },
  {
    name: "GitHub",
    href: "https://github.com/tc39",
    icon: octicons.code.heights[24].path,
  },
  {
    name: "Mastodon",
    href: "https://fosstodon.org/@TC39",
    rel: "me",
    icon: octicons.mention.heights[24].path,
  },
  {
    name: "Matrix",
    href: "https://matrix.to/#/#tc39-space:matrix.org",
    icon: octicons.people.heights[24].path,
  },
];
