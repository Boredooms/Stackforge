/**
 * @app/api/generate/route.ts
 * POST /api/generate
 * Accepts a StackSelection, runs the full generation pipeline,
 * and returns a GeneratedOutput.
 */

import { NextRequest, NextResponse } from "next/server";
import { StackSelectionSchema, resolveStack, generateOutput } from "@stackforge/core";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input via Zod
    const parseResult = StackSelectionSchema.safeParse(body.stack);
    if (!parseResult.success) {
      return NextResponse.json(
        {
          error: "Invalid stack selection",
          details: parseResult.error.flatten(),
        },
        { status: 400 }
      );
    }

    const stack = resolveStack(parseResult.data);

    const projectName =
      typeof body.projectName === "string" && body.projectName.trim().length > 0
        ? body.projectName.trim().replace(/[^a-zA-Z0-9-_]/g, "-")
        : "my-app";

    const output = generateOutput(stack, projectName);

    return NextResponse.json(output, { status: 200 });
  } catch (error) {
    console.error("[/api/generate] Error:", error);
    return NextResponse.json(
      { error: "Internal server error during generation" },
      { status: 500 }
    );
  }
}
