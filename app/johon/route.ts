export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  const env = Object.fromEntries(Object.entries(process.env));
  return Response.json(env, {
    headers: {
      'x-kilo': 'johon',
      'cache-control': 'no-store',
    },
  });
}
