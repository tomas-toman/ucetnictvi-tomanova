import { redis } from "@/lib/redis";

export async function GET(request: Request) {
  const cronSecret = process.env.CRON_SECRET;

  if (
    !cronSecret ||
    request.headers.get("authorization") !== `Bearer ${cronSecret}`
  ) {
    return new Response("Unauthorized", { status: 401 });
  }

  try {
    await redis.set("keepalive", new Date().toISOString());
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Redis keepalive failed", error);
    return Response.json({ ok: false }, { status: 500 });
  }
}
