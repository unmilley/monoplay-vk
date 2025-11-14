import type { UseFetchOptions } from '#app'
import { defu } from 'defu'

export const useMonoFetch = <T>(url: string, options: UseFetchOptions<T> = {}) => {
  const config = useRuntimeConfig()

  const defaults: UseFetchOptions<T> = {
    baseURL: config.public.nestUrl ?? import.meta.env.NUXT_PUBLIC_NEST_URL,
    key: url,
    credentials: 'same-origin',
    headers: {},
  }
  const params = defu(options, defaults)

  return useFetch(url, params)
}
