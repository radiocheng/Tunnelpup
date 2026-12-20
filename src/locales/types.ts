// Shared i18n types. `Strings` is inferred from en.ts, so adding a key there
// forces every complete locale to provide it.
import type { Strings } from "./en";

export type { Strings };

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends (...args: never[]) => string
    ? T[K]
    : T[K] extends (infer U)[]
      ? U[]
      : T[K] extends object
        ? DeepPartial<T[K]>
        : T[K];
};
