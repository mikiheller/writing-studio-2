import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");

  const projects = await prisma.project.findMany({
    where: type ? { type } : undefined,
    orderBy: [{ status: "asc" }, { order: "asc" }, { updatedAt: "desc" }],
  });

  return NextResponse.json(projects);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { title, type, status, content } = body;

  const maxOrder = await prisma.project.aggregate({
    where: { status: status || "idea" },
    _max: { order: true },
  });

  const project = await prisma.project.create({
    data: {
      title: title || "",
      type: type || "essay",
      status: status || "idea",
      content: content || "",
      order: (maxOrder._max.order ?? -1) + 1,
    },
  });

  return NextResponse.json(project, { status: 201 });
}
