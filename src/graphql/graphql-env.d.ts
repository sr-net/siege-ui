/* eslint-disable */
/* prettier-ignore */

export type introspection_types = {
    'Author': { kind: 'OBJECT'; name: 'Author'; fields: { 'name': { name: 'name'; type: { kind: 'NON_NULL'; name: never; ofType: { kind: 'SCALAR'; name: 'String'; ofType: null; }; } }; 'type': { name: 'type'; type: { kind: 'NON_NULL'; name: never; ofType: { kind: 'ENUM'; name: 'AuthorType'; ofType: null; }; } }; 'url': { name: 'url'; type: { kind: 'SCALAR'; name: 'String'; ofType: null; } }; }; };
    'AuthorType': { name: 'AuthorType'; enumValues: 'NAME' | 'YOUTUBE' | 'TWITCH' | 'REDDIT'; };
    'Boolean': unknown;
    'DateTime': unknown;
    'Gamemode': { name: 'Gamemode'; enumValues: 'BOMBS' | 'HOSTAGE' | 'CAPTURE_AREAS'; };
    'ID': unknown;
    'Int': unknown;
    'Mutation': { kind: 'OBJECT'; name: 'Mutation'; fields: { 'likeStrat': { name: 'likeStrat'; type: { kind: 'OBJECT'; name: 'Strat'; ofType: null; } }; 'unlikeStrat': { name: 'unlikeStrat'; type: { kind: 'OBJECT'; name: 'Strat'; ofType: null; } }; }; };
    'Query': { kind: 'OBJECT'; name: 'Query'; fields: { 'strat': { name: 'strat'; type: { kind: 'OBJECT'; name: 'Strat'; ofType: null; } }; 'strats': { name: 'strats'; type: { kind: 'NON_NULL'; name: never; ofType: { kind: 'OBJECT'; name: 'StratPage'; ofType: null; }; } }; }; };
    'Strat': { kind: 'OBJECT'; name: 'Strat'; fields: { 'acceptedAt': { name: 'acceptedAt'; type: { kind: 'SCALAR'; name: 'DateTime'; ofType: null; } }; 'atk': { name: 'atk'; type: { kind: 'NON_NULL'; name: never; ofType: { kind: 'SCALAR'; name: 'Boolean'; ofType: null; }; } }; 'author': { name: 'author'; type: { kind: 'NON_NULL'; name: never; ofType: { kind: 'OBJECT'; name: 'Author'; ofType: null; }; } }; 'def': { name: 'def'; type: { kind: 'NON_NULL'; name: never; ofType: { kind: 'SCALAR'; name: 'Boolean'; ofType: null; }; } }; 'description': { name: 'description'; type: { kind: 'NON_NULL'; name: never; ofType: { kind: 'SCALAR'; name: 'String'; ofType: null; }; } }; 'gamemodes': { name: 'gamemodes'; type: { kind: 'NON_NULL'; name: never; ofType: { kind: 'LIST'; name: never; ofType: { kind: 'NON_NULL'; name: never; ofType: { kind: 'ENUM'; name: 'Gamemode'; ofType: null; }; }; }; } }; 'liked': { name: 'liked'; type: { kind: 'NON_NULL'; name: never; ofType: { kind: 'SCALAR'; name: 'Boolean'; ofType: null; }; } }; 'score': { name: 'score'; type: { kind: 'NON_NULL'; name: never; ofType: { kind: 'SCALAR'; name: 'Int'; ofType: null; }; } }; 'shortId': { name: 'shortId'; type: { kind: 'NON_NULL'; name: never; ofType: { kind: 'SCALAR'; name: 'Int'; ofType: null; }; } }; 'submission': { name: 'submission'; type: { kind: 'NON_NULL'; name: never; ofType: { kind: 'SCALAR'; name: 'Boolean'; ofType: null; }; } }; 'title': { name: 'title'; type: { kind: 'NON_NULL'; name: never; ofType: { kind: 'SCALAR'; name: 'String'; ofType: null; }; } }; 'uuid': { name: 'uuid'; type: { kind: 'NON_NULL'; name: never; ofType: { kind: 'SCALAR'; name: 'ID'; ofType: null; }; } }; }; };
    'StratPage': { kind: 'OBJECT'; name: 'StratPage'; fields: { 'items': { name: 'items'; type: { kind: 'NON_NULL'; name: never; ofType: { kind: 'LIST'; name: never; ofType: { kind: 'NON_NULL'; name: never; ofType: { kind: 'OBJECT'; name: 'Strat'; ofType: null; }; }; }; } }; 'lastPage': { name: 'lastPage'; type: { kind: 'NON_NULL'; name: never; ofType: { kind: 'SCALAR'; name: 'Int'; ofType: null; }; } }; }; };
    'String': unknown;
};

/** An IntrospectionQuery representation of your schema.
 *
 * @remarks
 * This is an introspection of your schema saved as a file by GraphQLSP.
 * It will automatically be used by `gql.tada` to infer the types of your GraphQL documents.
 * If you need to reuse this data or update your `scalars`, update `tadaOutputLocation` to
 * instead save to a .ts instead of a .d.ts file.
 */
export type introspection = {
  name: never;
  query: 'Query';
  mutation: 'Mutation';
  subscription: never;
  types: introspection_types;
};

import * as gqlTada from 'gql.tada';

declare module 'gql.tada' {
  interface setupSchema {
    introspection: introspection
  }
}