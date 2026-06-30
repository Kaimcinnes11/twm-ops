// Faithful-port type shim. `scripts/twm-data.ts` hand-declares a minimal
// `process` (a deliberate choice in the source — see its `declare const process`
// block), so `process.stdin`/`process.stdout` are loose types that
// @types/node's strict `createInterface(options: ReadLineOptions)` signature
// rejects. The call is correct at runtime — Node passes the real streams — so we
// append one permissive overload matching exactly the shape the script passes,
// instead of editing the ported script. fs/os/path stay strictly typed.
declare module "node:readline" {
  export function createInterface(options: {
    input: unknown;
    output: unknown;
    terminal?: boolean;
  }): Interface;
}
