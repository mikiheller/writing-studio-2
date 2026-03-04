import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { projectId, newStatus, newOrder } = body as {
    projectId: string;
    newStatus: string;
    newOrder: number;
  };

  await prisma.$transaction(async (tx) => {
    // Shift existing items in the target column to make room
    await tx.project.updateMany({
      where: {
        status: newStatus,
        order: { gte: newOrder },
        id: { not: projectId },
      },
      data: { order: { increment: 1 } },
    });

    await tx.project.update({
      where: { id: projectId },
      data: { status: newStatus, order: newOrder },
    });
  });

  return NextResponse.json({ success: true });
}
