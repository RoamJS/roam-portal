const PAGE_SIZE = 4;

export const getTweetResults = (results) =>
  (results ?? []).filter(
    (result) => typeof result?.tweet?.url === "string" && result.tweet.url
  );

export const nextTweetCount = (visibleCount, totalCount) =>
  Math.min(visibleCount + PAGE_SIZE, totalCount);

export const firstTweetCount = () => PAGE_SIZE;

// scrollTop can be fractional while the two heights are rounded to CSS pixels.
export const isAtTweetListEnd = ({ scrollTop, clientHeight, scrollHeight }) =>
  scrollTop > 0 && scrollHeight - clientHeight - scrollTop <= 1;
