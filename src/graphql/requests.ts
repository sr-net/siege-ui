import { print } from "@0no-co/graphql.web"
import type { TadaDocumentNode, VariablesOf } from "gql.tada"
import { onMounted, onUnmounted, reactive, ref, toRefs } from "vue"

import { getShortIdFromUrl, localStorageRef } from "@/utils"

import {
  type Gamemode,
  likeMutation,
  type Strat,
  stratQuery,
  unlikeMutation,
} from "./operations"

export type Team = "atk" | "def"

const postGraphql = async <R, V>(
  document: TadaDocumentNode<R, V>,
  variables: NoInfer<V>,
) => {
  const response = await fetch("https://siege.stratroulette.net/graphql", {
    credentials: "include",
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: print(document),
      variables,
    }),
  })

  const { data } = (await response.json()) as { data?: R }
  return data
}

export const randomStratQuery = async (variables: VariablesOf<typeof stratQuery>) => {
  const data = await postGraphql(stratQuery, variables)
  return data?.strat
}

export const toggleLikeMutation = async (
  liked: boolean,
  variables: VariablesOf<typeof likeMutation>,
) => {
  if (liked) {
    const data = await postGraphql(unlikeMutation, variables)
    return data?.unlikeStrat
  }

  const data = await postGraphql(likeMutation, variables)
  return data?.likeStrat
}

export const useStrat = () => {
  const gamemode = localStorageRef("gamemode", "HOSTAGE")
  const exclude = localStorageRef("exclude", [] as number[])

  const state = reactive({
    initiated: ref(false),
    shortId: ref(getShortIdFromUrl(location.href)),
    strat: ref<Partial<Strat> | null>({
      title: "Select a team to begin!",
    }),
    loading: ref(false),
  })

  const fetchStrat = async (team?: Team) => {
    if (gamemode.value == null) return

    if (team != null) {
      state.shortId = null
    }

    if (state.strat?.shortId != null) {
      if (exclude.value.length >= 15) {
        exclude.value.splice(0, 1)
      }

      exclude.value.push(state.strat.shortId)
    }

    state.initiated = true
    state.loading = true

    const random = state.shortId == null
    const result = await randomStratQuery({
      random,
      shortId: state.shortId,
      atk: team === "atk",
      def: team === "def",
      exclude: !random ? exclude.value : [],
      gamemode: gamemode.value,
    })

    setTimeout(() => {
      state.loading = false
      state.strat = result ?? null
      location.hash = result?.shortId.toString() ?? ""
    }, 250)
  }

  const setGamemode = (gm: Gamemode) => {
    gamemode.value = gm
  }

  const toggleLiked = async () => {
    if (state.strat?.uuid == null || state.strat.liked == null) return

    const result = await toggleLikeMutation(state.strat.liked, { uuid: state.strat.uuid })

    state.strat = {
      ...state.strat,
      ...result,
    }
  }

  const updateShortId = ({ newURL }: HashChangeEvent) => {
    state.shortId = getShortIdFromUrl(newURL)
  }

  onMounted(() => {
    window.addEventListener("hashchange", updateShortId)
  })

  onUnmounted(() => {
    window.removeEventListener("hashchange", updateShortId)
  })

  return {
    ...toRefs(state),
    gamemode,
    fetchStrat,
    setGamemode,
    toggleLiked,
  }
}
