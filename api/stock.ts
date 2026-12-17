import { Redis } from '@upstash/redis'

type IngredientKey = 'lettuce' | 'redOnion' | 'bread' | 'meat' | 'sauce' | 'tomato'
type IngredientStock = Record<IngredientKey, boolean>

interface StockUpdatePayload {
    action?: unknown
    pin?: unknown
    stock?: unknown
}

const STOCK_STORAGE_KEY = 'culto_kibab_stock'

const INGREDIENT_KEYS: IngredientKey[] = [
    'lettuce',
    'redOnion',
    'bread',
    'meat',
    'sauce',
    'tomato',
]

const DEFAULT_STOCK: IngredientStock = {
    lettuce: true,
    redOnion: false,
    bread: true,
    meat: true,
    sauce: false,
    tomato: true,
}

function getRedisClient(): Redis {
    const url = process.env.KV_REST_API_URL
    const token = process.env.KV_REST_API_TOKEN

    if (!url || !token) {
        throw new Error('Missing KV_REST_API_URL or KV_REST_API_TOKEN environment variables.')
    }

    return new Redis({ url, token })
}

export async function GET(): Promise<Response> {
    try {
        const redis = getRedisClient()
        const savedStock = await redis.get<Partial<IngredientStock>>(STOCK_STORAGE_KEY)
        const stock: IngredientStock = savedStock
            ? { ...DEFAULT_STOCK, ...savedStock }
            : DEFAULT_STOCK

        return Response.json(stock, {
            headers: { 'Cache-Control': 'no-store' },
        })
    } catch {
        return Response.json({ error: 'Failed to load stock' }, { status: 500 })
    }
}

export async function POST(request: Request): Promise<Response> {
    try {
        const body = (await request.json()) as StockUpdatePayload
        const adminPin = process.env.ADMIN_PIN?.trim()

        if (!adminPin || typeof body.pin !== 'string' || body.pin.trim() !== adminPin) {
            return Response.json({ error: 'Invalid PIN' }, { status: 401 })
        }

        if (body.action === 'verify') {
            return Response.json({ ok: true })
        }

        if (!body.stock || typeof body.stock !== 'object') {
            return Response.json({ error: 'Invalid stock payload' }, { status: 400 })
        }

        const rawStock = body.stock as Record<string, unknown>
        const sanitizedStock = {} as IngredientStock

        for (const key of INGREDIENT_KEYS) {
            const value = rawStock[key]
            if (typeof value !== 'boolean') {
                return Response.json({ error: `Invalid value for ${key}` }, { status: 400 })
            }
            sanitizedStock[key] = value
        }

        const redis = getRedisClient()
        await redis.set(STOCK_STORAGE_KEY, sanitizedStock)

        return Response.json({ ok: true, stock: sanitizedStock })
    } catch {
        return Response.json({ error: 'Failed to update stock' }, { status: 500 })
    }
}