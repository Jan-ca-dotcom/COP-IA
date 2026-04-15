import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const [examples, count] = await Promise.all([
      prisma.example.findMany({
        orderBy: { createdAt: "desc" },
        take: 50,
      }),
      prisma.example.count(),
    ]);

    return NextResponse.json({
      count,
      examples: examples.map((row) => ({
        id: row.id,
        label: row.label,
        createdAt: row.createdAt.toISOString(),
      })),
    });
  } catch {
    const message =
      process.env.NODE_ENV === "development"
        ? "No se pudo consultar la base de datos. Comprueba DATABASE_URL y que las migraciones estén aplicadas."
        : "Error al consultar la base de datos.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
