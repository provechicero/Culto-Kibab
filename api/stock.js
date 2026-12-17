import { Redis } from '@upstash/redis';
const redis = Redis.fromEnv();
const STOCK_STORAGE_KEY = 'culto_kibab_stock';
const INGREDIENT_KEYS = [
    'lettuce',
    'redOnion',
    'bread',
    'meat',
    'sauce',
    'tomato',
];
const DEFAULT_STOCK = {
    lettuce: true,
    redOnion: false,
    bread: true,
    meat: true,
    sauce: false,
    tomato: true,
};
export async function GET() {
    try {
        const savedStock = await redis.get(STOCK_STORAGE_KEY);
        const stock = savedStock
            ? { ...DEFAULT_STOCK, ...savedStock }
            : DEFAULT_STOCK;
        return Response.json(stock, {
            headers: { 'Cache-Control': 'no-store' },
        });
    }
    catch {
        return Response.json({ error: 'Failed to load stock' }, { status: 500 });
    }
}
export async function POST(request) {
    try {
        const body = (await request.json());
        const adminPin = process.env.ADMIN_PIN;
        if (!adminPin || typeof body.pin !== 'string' || body.pin !== adminPin) {
            return Response.json({ error: 'Invalid PIN' }, { status: 401 });
        }
        if (!body.stock || typeof body.stock !== 'object') {
            return Response.json({ error: 'Invalid stock payload' }, { status: 400 });
        }
        const rawStock = body.stock;
        const sanitizedStock = {};
        for (const key of INGREDIENT_KEYS) {
            const value = rawStock[key];
            if (typeof value !== 'boolean') {
                return Response.json({ error: `Invalid value for ${key}` }, { status: 400 });
            }
            sanitizedStock[key] = value;
        }
        await redis.set(STOCK_STORAGE_KEY, sanitizedStock);
        return Response.json({ ok: true, stock: sanitizedStock });
    }
    catch {
        return Response.json({ error: 'Failed to update stock' }, { status: 500 });
    }
}
//# sourceMappingURL=stock.js.map