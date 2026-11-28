<template>
  <div class="ras-tweet-results-container">
    <div
      ref="results"
      @scroll.passive="onResultsScroll"
      class="ras-results-container"
    >
      <div
        v-for="(blockResult, idx) in tweetResults.slice(0, visibleCount)"
        :key="blockResult.blockUid"
        class="ras-result ras-tweet-container"
        @mouseover="onHoverElmIndex = idx"
        @mouseleave="onHoverElmIndex = null"
        @click="navigateToPage($event, blockResult)"
      >
        <TweetCard :key="blockResult.tweet.url" :url="blockResult.tweet.url" />
        <timeAction
          v-if="!('pageTitle' in blockResult)"
          :index="idx"
          :hoveredIndex="onHoverElmIndex"
          :blockResult="blockResult"
        />
        <copyReference
          v-if="blockResult.blockUid"
          :blockUid="blockResult.blockUid"
        />
      </div>
      <button
        v-if="!allTweetsVisible"
        type="button"
        class="ras-load-more-tweets"
        @click="loadMoreTweets"
      >
        Load more tweets
      </button>
    </div>
  </div>
</template>
<script>
import timeAction from "../../shared/blockActions/timeAction.vue";
import copyReference from "../../shared/blockActions/copyReferenceAction.vue";
import roamAdapter from "../../../adapters/roamAdapter";

import TweetCard from "./TweetCard.vue";

import {
  getTweetResults,
  nextTweetCount,
  firstTweetCount,
  isAtTweetListEnd,
} from "./tweetResultPage.mjs";

export default {
  name: "ras-result-tweet",
  components: { TweetCard, timeAction, copyReference },
  mixins: [roamAdapter],
  props: { blockResults: Array },
  data() {
    return { onHoverElmIndex: null, visibleCount: firstTweetCount() };
  },
  computed: {
    tweetResults() {
      // The parent can still have the previous scope's results during a switch.
      return getTweetResults(this.blockResults);
    },
    allTweetsVisible() {
      return this.visibleCount >= this.tweetResults.length;
    },
  },
  watch: {
    blockResults() {
      this.visibleCount = firstTweetCount();
      this.onHoverElmIndex = null;
      if (this.$refs.results) this.$refs.results.scrollTop = 0;
    },
  },
  methods: {
    onResultsScroll({ currentTarget }) {
      if (isAtTweetListEnd(currentTarget)) this.loadMoreTweets();
    },
    loadMoreTweets() {
      if (this.allTweetsVisible) return;
      this.visibleCount = nextTweetCount(
        this.visibleCount,
        this.tweetResults.length
      );
    },
    navigateToPage(event, result) {
      let uid = result.isPage ? result.pageUid : result.blockUid;

      if (event.shiftKey) {
        this.roamOpenSidebar(uid);
        return true;
      }

      const url = new URL(window.location.href);
      let parts = url.hash.split("/");
      url.hash = parts.slice(0, 3).concat(["page"]).join("/");

      window.location.hash = url.hash + "/" + uid;
      window.roamPortal.hide();
    },
  },
};
</script>
<style scoped>
.ras-results-container {
  height: 100%;
  overflow-y: auto;
}
.ras-tweet-container {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
}
.ras-tweet-container a {
  overflow-wrap: anywhere;
}
.ras-load-more-tweets {
  margin: 6px 12px;
  padding: 5px 8px;
  color: inherit;
  background: transparent;
  border: 1px solid currentColor;
  border-radius: 3px;
  cursor: pointer;
}
</style>
