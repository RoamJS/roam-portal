import assert from "node:assert/strict";
import test from "node:test";

import {
  firstTweetCount,
  getTweetResults,
  nextTweetCount,
} from "../src/components/views/tweet/tweetResultPage.mjs";

test("ignore stale and incomplete results before counting or slicing tweet rows", () => {
  const first = { blockUid: "one", tweet: { url: "https://x.com/help/status/1" } };
  const second = { blockUid: "two", tweet: { url: "https://x.com/help/status/2" } };
  assert.deepEqual(
    getTweetResults([null, { blockUid: "old" }, first, { tweet: {} }, { tweet: { url: "" } }, second]),
    [first, second]
  );
  assert.deepEqual(getTweetResults(undefined), []);
});

test("add one page at a time and stop at the number of valid tweets", () => {
  const first = firstTweetCount();
  const second = nextTweetCount(first, 9);
  assert.equal(first, 4);
  assert.equal(second, 8);
  assert.equal(nextTweetCount(second, 9), 9);
  assert.equal(nextTweetCount(9, 9), 9);
});
