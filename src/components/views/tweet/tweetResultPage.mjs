const PAGE_SIZE = 4;

export const getTweetResults = (results) =>
  (results ?? []).filter(
    (result) => typeof result?.tweet?.url === "string" && result.tweet.url
  );

export const nextTweetCount = (visibleCount, totalCount) =>
  Math.min(visibleCount + PAGE_SIZE, totalCount);

export const firstTweetCount = () => PAGE_SIZE;
