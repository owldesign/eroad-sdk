import { AsyncLocalStorage } from 'node:async_hooks';
import type { OpenAPIConfig } from '../generated/nz';

type ConfigKey = keyof OpenAPIConfig;

const CONFIG_KEYS: ConfigKey[] = [
  'BASE',
  'VERSION',
  'WITH_CREDENTIALS',
  'CREDENTIALS',
  'TOKEN',
  'USERNAME',
  'PASSWORD',
  'HEADERS',
  'ENCODE_PATH',
];

export interface OpenAPIContext {
  readonly defaults: OpenAPIConfig;
  runWithConfig<T>(config: Partial<OpenAPIConfig>, fn: () => T): T;
}

export const createOpenAPIContext = (openapi: OpenAPIConfig): OpenAPIContext => {
  const storage = new AsyncLocalStorage<OpenAPIConfig>();
  const defaults: OpenAPIConfig = { ...openapi };

  for (const key of CONFIG_KEYS) {
    Object.defineProperty(openapi, key, {
      configurable: true,
      enumerable: true,
      get() {
        return storage.getStore()?.[key] ?? defaults[key];
      },
      set(value) {
        (defaults as Record<ConfigKey, unknown>)[key] = value;
      },
    });
  }

  return {
    get defaults() {
      return { ...defaults };
    },
    runWithConfig<T>(config: Partial<OpenAPIConfig>, fn: () => T): T {
      const merged = {
        ...defaults,
        ...config,
      } as OpenAPIConfig;
      return storage.run(merged, fn);
    },
  };
};
