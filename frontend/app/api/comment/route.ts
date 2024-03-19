// pages/api/comments.js
import { parse } from "cookie";
import createComment from "@/graphql/postComment";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { nextUrl: url, geo, ip, headers } = request;
  const cookieHeader = headers.get("cookie") || "";
  const cookies = parse(cookieHeader);
  const token = cookies["payload-token"];

  if (!token) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  // Necesitas esperar a que todos los datos sean leídos del stream del cuerpo de la solicitud.
  const body = await request.json();
  const { postId, content, author } = body;

  try {
    const newComment = await createComment(postId, content, author, token);
    return new NextResponse(JSON.stringify(newComment), {
      status: 201,
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    return new NextResponse(
      JSON.stringify({
        message: "Error creating comment",
        error: error.message,
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
  }
}
