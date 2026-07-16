// lib/logs.ts
// Registro de actividad — usado por todos los módulos de /admin
import { db } from "@/lib/db";

interface LogInput {
  actorEmail: string;
  action: string;        // e.g. "post.created", "tool.published", "user.suspended"
  entity?: string;        // "Post" | "Tool" | "Category" | "User" ...
  entityId?: string;
  metadata?: Record<string, unknown>;
}

export async function logActivity(input: LogInput) {
  try {
    await db.activityLog.create({
      data: {
        actorEmail: input.actorEmail,
        action: input.action,
        entity: input.entity,
        entityId: input.entityId,
        metadata: input.metadata ? JSON.stringify(input.metadata) : undefined,
      },
    });
  } catch (err) {
    // Logging must never break the main request flow
    console.error("logActivity error:", err);
  }
}

export async function getRecentLogs(limit = 50) {
  return db.activityLog.findMany({
    orderBy: { createdAt: "desc" },
    take: limit,
  });
}
