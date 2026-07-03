/**
 * @app/api/recommend/route.ts
 * GET /api/recommend?category=saas
 * Returns a recommended StackSelection for the given project category.
 */

import { NextRequest, NextResponse } from "next/server";
import { ProjectCategorySchema, recommendStack } from "@stackforge/core";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const categoryParam = searchParams.get("category");

  const parseResult = ProjectCategorySchema.safeParse(categoryParam);
  if (!parseResult.success) {
    return NextResponse.json(
      {
        error: "Invalid or missing category parameter",
        validCategories: ProjectCategorySchema.options,
      },
      { status: 400 }
    );
  }

  try {
    const recommended = recommendStack(parseResult.data);
    return NextResponse.json({ stack: recommended }, { status: 200 });
  } catch (error) {
    console.error("[/api/recommend] Error:", error);
    return NextResponse.json(
      { error: "Failed to generate recommendation" },
      { status: 500 }
    );
  }
}
