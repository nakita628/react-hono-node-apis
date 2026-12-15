import { client } from '@repo/client/hono2'
import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/react-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  DefaultError,
  QueryClient,
} from '@tanstack/react-query'
import type { ClientRequestOptions } from 'hono/client'
import { parseResponse } from 'hono/client'

export function getHono2Key() {
  return ['hono2'] as const
}

export function getHono2QueryKey() {
  return ['hono2', '/hono2'] as const
}

export function getHono2QueryOptions<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.hono2.$get>>>>>,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.hono2.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getHono2QueryKey>
  >({
    queryKey: getHono2QueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.hono2.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useHono2<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.hono2.$get>>>>>,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.hono2.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getHono2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHono2QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHono2<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.hono2.$get>>>>>,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.hono2.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getHono2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHono2QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
