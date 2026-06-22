/** Minimal typings so `nest build` works without @types/pg (e.g. low-memory EC2). */
declare module 'pg' {
  export class Pool {
    constructor(config?: object);
    query(...args: unknown[]): unknown;
    end(): Promise<void>;
  }
}
