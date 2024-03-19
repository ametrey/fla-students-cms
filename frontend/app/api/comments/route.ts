import getComments from "@/graphql/getComments";
import { parse } from "cookie";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  console.log(request.url);
  const url = new URL(request.url);
  const postId = url.searchParams.get("postId");
  const cookieHeader = request.headers.get("cookie") || "";
  const cookies = parse(cookieHeader);
  const token = cookies["payload-token"];

  if (!token) {
    console.error("Token not finded or not valid");
    return new Response("Unauthorized", { status: 401 });
  }

  const comments = await getComments(postId, token);

  return new Response(JSON.stringify(comments), {
    headers: { "Content-Type": "application/json" },
    status: 200,
  });
}
