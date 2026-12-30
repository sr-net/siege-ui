import type {
  DocumentDecoration,
  graphql as gqlTada,
  ResultOf,
  VariablesOf,
} from "gql.tada"

declare module "gql.tada" {
  interface setupSchema {
    scalars: { DateTime: string }
  }
}

export type Operation<Result, Variables> = string & DocumentDecoration<Result, Variables>

const graphql = <Source extends string>(source: Source) => {
  const infer = (parse: typeof gqlTada) => parse(source)
  type Document = ReturnType<typeof infer>
  return source as Operation<ResultOf<Document>, VariablesOf<Document>>
}

export const stratQuery = graphql(`
  query Strat(
    $random: Boolean!
    $atk: Boolean!
    $def: Boolean!
    $gamemode: Gamemode!
    $shortId: Int
    $exclude: [Int!]
  ) {
    strat(
      random: $random
      shortId: $shortId
      atk: $atk
      def: $def
      gamemode: $gamemode
      excludeShortIds: $exclude
    ) {
      uuid
      shortId
      title
      description
      author {
        name
        type
        url
      }
      score
      liked
    }
  }
`)

export const likeMutation = graphql(`
  mutation LikeStrat($uuid: ID!) {
    likeStrat(uuid: $uuid) {
      uuid
      score
      liked
    }
  }
`)

export const unlikeMutation = graphql(`
  mutation UnlikeStrat($uuid: ID!) {
    unlikeStrat(uuid: $uuid) {
      uuid
      score
      liked
    }
  }
`)

export type Strat = NonNullable<ResultOf<typeof stratQuery>["strat"]>
export type Gamemode = VariablesOf<typeof stratQuery>["gamemode"]
