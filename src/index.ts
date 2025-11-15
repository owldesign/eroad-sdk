import * as NzApi from './generated/nz';
import * as UsApi from './generated/na';
import type { OpenAPIConfig } from './generated/nz';
import { createOpenAPIContext } from './internal/openapiContext';

type RegionMap = {
  readonly nz: {
    readonly module: typeof NzApi;
    readonly context: ReturnType<typeof createOpenAPIContext>;
  };
  readonly us: {
    readonly module: typeof UsApi;
    readonly context: ReturnType<typeof createOpenAPIContext>;
  };
};

type ValueOrFactory<T> = T | (() => T | Promise<T>);

type ServiceKeys<T> = {
  [K in keyof T]: K extends `${string}Service` ? K : never;
}[keyof T];

type ExtractServices<T> = Pick<T, ServiceKeys<T>>;

const REGIONS: RegionMap = {
  nz: {
    module: NzApi,
    context: createOpenAPIContext(NzApi.OpenAPI),
  },
  us: {
    module: UsApi,
    context: createOpenAPIContext(UsApi.OpenAPI),
  },
};

export type SupportedCountry = keyof typeof REGIONS;

type RegionModule<TCountry extends SupportedCountry> = (typeof REGIONS)[TCountry]['module'];

type HeadersInput = Record<string, string | number | boolean | undefined>;

export interface EroadSdkOptions<TCountry extends SupportedCountry = SupportedCountry> {
  country: TCountry;
  apiKey: ValueOrFactory<string>;
  baseUrl?: string;
  /**
   * Additional headers that should be included with every request
   */
  defaultHeaders?: ValueOrFactory<HeadersInput>;
  /**
   * Enable cross-origin credential support if you are using the SDK in the browser
   */
  withCredentials?: boolean;
  /**
   * Underlying fetch credential mode. Defaults to `include` (recommended by Swagger definition)
   */
  credentials?: OpenAPIConfig['CREDENTIALS'];
}

export interface EroadSdk<TCountry extends SupportedCountry> {
  /** The region that this SDK instance talks to */
  readonly country: TCountry;
  /** Auto-configured, ready to call service layer */
  readonly services: ExtractServices<RegionModule<TCountry>>;
  /** The base URL that the client is currently pointing to */
  readonly baseUrl: string;
}

const API_KEY_HEADER = 'ApiKey';

const ensureApiKey = (value: string): string => {
  if (!value || typeof value !== 'string') {
    throw new Error('An EROAD ApiKey header value is required to use the SDK.');
  }
  const trimmed = value.trim();
  if (!trimmed) {
    throw new Error('An EROAD ApiKey header value is required to use the SDK.');
  }
  return trimmed;
};

const normalizeHeaders = (headers: HeadersInput | undefined): Record<string, string> => {
  if (!headers) {
    return {};
  }
  return Object.entries(headers).reduce<Record<string, string>>((acc, [key, value]) => {
    if (value === undefined) {
      return acc;
    }
    acc[key] = String(value);
    return acc;
  }, {});
};

const resolveValue = async <T>(value: ValueOrFactory<T>): Promise<T> => {
  if (typeof value === 'function') {
    return await (value as () => T | Promise<T>)();
  }
  return value;
};

const createHeadersResolver = (
  apiKey: ValueOrFactory<string>,
  extras?: ValueOrFactory<HeadersInput>,
) => async (): Promise<Record<string, string>> => {
  const resolvedKey = ensureApiKey(await resolveValue(apiKey));
  const merged = normalizeHeaders(extras ? await resolveValue(extras) : undefined);
  return {
    ...merged,
    [API_KEY_HEADER]: resolvedKey,
  };
};

const createServiceWrappers = <TModule>(
  module: TModule,
  run: <R>(fn: () => R) => R,
): ExtractServices<TModule> => {
  const entries = Object.entries(module as Record<string, unknown>);
  const wrapped: Record<string, unknown> = {};

  for (const [key, value] of entries) {
    if (typeof value === 'function' && key.endsWith('Service')) {
      wrapped[key] = new Proxy(value, {
        get(target, prop, receiver) {
          const original = Reflect.get(target, prop, receiver);
          if (typeof original !== 'function') {
            return original;
          }
          return (...args: unknown[]) => run(() => (original as (...args: unknown[]) => unknown).apply(target, args));
        },
      });
    }
  }

  return wrapped as ExtractServices<TModule>;
};

export function createEroadSdk<TCountry extends SupportedCountry>(
  options: EroadSdkOptions<TCountry>,
): EroadSdk<TCountry> {
  const region = REGIONS[options.country];
  if (!region) {
    throw new Error(`Unsupported country: ${options.country}`);
  }

  const baseUrl = options.baseUrl ?? region.context.defaults.BASE;
  const headerResolver = createHeadersResolver(options.apiKey, options.defaultHeaders);
  const credentials = options.credentials ?? region.context.defaults.CREDENTIALS;
  const withCredentials = options.withCredentials ?? region.context.defaults.WITH_CREDENTIALS;

  const runWithConfig = <R>(fn: () => R) =>
    region.context.runWithConfig(
      {
        BASE: baseUrl,
        WITH_CREDENTIALS: withCredentials,
        CREDENTIALS: credentials,
        HEADERS: headerResolver,
      },
      fn,
    );

  const services = createServiceWrappers(region.module, runWithConfig);

  return {
    country: options.country,
    services,
    baseUrl,
  };
}

export { NzApi as NewZealandApi, UsApi as UsaApi };
