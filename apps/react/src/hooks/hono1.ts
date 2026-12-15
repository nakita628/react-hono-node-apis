import { client } from '@repo/client/hono1'
import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/react-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  DefaultError,
  QueryClient,
} from '@tanstack/react-query'
import type { ClientRequestOptions } from 'hono/client'
import { parseResponse } from 'hono/client'

export function getHono1Key() {
  return ['hono1'] as const
}

export function getHono1QueryKey() {
  return ['hono1', '/hono1'] as const
}

export function getHono1QueryOptions<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.hono1.$get>>>>>,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.hono1.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getHono1QueryKey>
  >({
    queryKey: getHono1QueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.hono1.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useHono1<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.hono1.$get>>>>>,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.hono1.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getHono1QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHono1QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHono1<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.hono1.$get>>>>>,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.hono1.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getHono1QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHono1QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
