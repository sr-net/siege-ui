<template>
  <div class="info-container" :class="{ loading, hide: author == null }">
    <div class="short-id">
      <button
        type="button"
        title="Copy link"
        :aria-label="`Copy link to #${shortId}`"
        :disabled="loading || shortId == null"
        @click="copyLink"
      >
        #{{ shortId }}
      </button>
      <span role="status">{{ copyStatus }}</span>
    </div>

    <div v-if="author != null" class="author">
      <a :href="author.url ?? undefined" target="_blank" rel="noopener">
        <span class="type" v-html="authorIcons[author.type]" />
        {{ prefix }}{{ author.name }}
      </a>
    </div>

    <div class="score">+{{ score }}</div>
  </div>
</template>

<script vapor setup lang="ts">
import { computed, onUnmounted, shallowRef, watch } from "vue"

import type { Strat } from "@/graphql/operations"

import nameIcon from "../assets/name.svg?raw"
import redditIcon from "../assets/reddit.svg?raw"
import twitchIcon from "../assets/twitch.svg?raw"
import youtubeIcon from "../assets/youtube.svg?raw"

const props = defineProps<{
  loading: boolean
  shortId?: number | null
  author?: Strat["author"] | null
  score?: number | null
}>()

const prefix = computed(() => (props.author?.type === "REDDIT" ? "/u/" : ""))

const authorIcons = {
  NAME: nameIcon,
  REDDIT: redditIcon,
  TWITCH: twitchIcon,
  YOUTUBE: youtubeIcon,
} satisfies Record<Strat["author"]["type"], string>

const copyStatus = shallowRef("")
let resetTimer: number | undefined

const resetStatus = () => {
  window.clearTimeout(resetTimer)
  copyStatus.value = ""
}

watch(() => props.shortId, resetStatus)
onUnmounted(resetStatus)

const copyLink = async () => {
  resetStatus()
  try {
    await navigator.clipboard.writeText(location.href)
    copyStatus.value = "Copied!"
  } catch {
    copyStatus.value = "Failed"
  }
  resetTimer = window.setTimeout(resetStatus, 2000)
}
</script>

<style scoped lang="scss">
@use "../theme";

.info-container {
  flex-shrink: 0;
  position: relative;
  display: flex;
  justify-content: space-between;
  width: 100%;
  height: 30px;
  padding: 5px 25px;
  border-bottom: 2px solid theme.$border;

  background: theme.$bg100;
  color: theme.$text400;
  font-size: 15px;
  overflow: hidden;
  transition:
    theme.$transitions,
    height 0.25s,
    padding 0.25s,
    border-bottom 0.25s;

  @include theme.mobile {
    padding: 5px 15px;
  }

  &.hide {
    height: 0;
    padding: 0 25px;
    border-bottom: 0 solid theme.$border;
  }

  & > div {
    transition:
      theme.$transitions,
      opacity 0.25s;
  }

  &.loading > div {
    opacity: 0;
  }

  & > .author {
    position: relative;
    height: 100%;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;

    & > a {
      display: flex;
      justify-content: center;
      align-items: center;
      color: theme.$text300;
      text-decoration: none;

      & > .type {
        height: 18px;
        width: 18px;
        margin-right: 5px;
      }
    }
  }

  & > .short-id,
  & > .score {
    width: 60px;
    flex-shrink: 0;
    font-weight: 300;
    font-variant-numeric: tabular-nums;
    letter-spacing: 0.5px;

    &.score {
      color: theme.$green;
      text-align: right;
    }

    &.short-id {
      position: relative;

      button {
        background: none;
        border: 0;
        color: inherit;
        cursor: pointer;
        font: inherit;
        letter-spacing: inherit;
        margin: -3px 0;
        min-height: 24px;
        min-width: 24px;
        padding: 0;

        &:focus-visible {
          outline: 1px solid currentColor;
        }
      }

      [role="status"]:not(:empty) {
        position: absolute;
        inset: 0;
        background: theme.$bg100;
        pointer-events: none;
      }
    }

    &.hidden {
      opacity: 0;
    }
  }
}
</style>
