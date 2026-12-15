import type { api } from '@repo/hono1'
import { hc } from 'hono/client'

const baseUrl = import.meta.env.VITE_HONO1_URL!

type Client = ReturnType<typeof hc<typeof api>>

const hcWithType = (...args: Parameters<typeof hc>): Client => hc<typeof api>(...args)

export const client = hcWithType(baseUrl)
