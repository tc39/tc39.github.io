import { isDeepStrictEqual } from "node:util";

import eleventyFetch from "@11ty/eleventy-fetch";

const proposalCredits = ({ authors, champions }) => {
  if (authors?.length && isDeepStrictEqual(authors, champions)) {
    return [{ label: "authors-and-champions", names: authors }];
  }

  return [
    { label: authors?.length === 1 ? "author" : "authors", names: authors },
    {
      label: champions?.length === 1 ? "champion" : "champions",
      names: champions,
    },
  ].filter(({ names }) => names?.length);
};

const stages = async () => {
  const json = await eleventyFetch("https://tc39.es/dataset/proposals.json", {
    duration: "1h",
    type: "json",
  });

  return json
    .filter(({ stage }) => stage === 3)
    .map((proposal) => ({
      ...proposal,
      credits: proposalCredits(proposal),
    }));
};

export default stages;
