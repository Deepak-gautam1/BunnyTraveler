// Placeholder for the generated Supabase types. The real types.ts is gitignored
// to keep the database schema private, so CI copies this file in its place.
//
// The import below does not exist on purpose: it makes TypeScript treat all
// database types as unresolved, so CI checks the rest of the code but NOT table
// or column names. A plain `any` does not work, because supabase-js then guesses
// every joined table to be a list.
//
// For full checking, generate your own:
// npx supabase gen types typescript --project-id YOUR_PROJECT_ID > src/integrations/supabase/types.ts
// @ts-expect-error -- deliberately missing, see above
export type { Database } from "./schema-not-published";
