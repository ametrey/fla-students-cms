import { cookies } from "next/headers";
import { Reply } from "@/types/types";

async function getReplies(commentId: string): Promise<Reply[]> {
  const endpoint = process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT || "";
  const cookieStore = cookies();
  const token = cookieStore.get("payload-token")?.value;

  const graphQLQuery = `
  query GetReplies($commentId: JSON!) {
    Replies(where: { comment: { equals: $commentId } }, sort: "createdAt:desc") {
      docs {
        id
        content
        author
        updatedAt
        createdAt
        comment {
          id
        }
      }
    }
  }
    `;

  // postId should be a string since that's the type expected by your GraphQL API for an ID.
  const variables = {
    commentId,
  };

  const response = await fetch(endpoint, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      Authorization: `JWT ${token}`, // Make sure this is the correct auth scheme (Bearer might be used instead of JWT)
    },
    cache: "no-store",
    body: JSON.stringify({ query: graphQLQuery, variables }),
  });

  if (!response.ok) {
    console.error("Failed to fetch API:", response.statusText);
    throw new Error("Network response was not ok.");
  }

  const json = await response.json();

  if (json.errors) {
    console.error("GraphQL Errors:", json.errors);
    throw new Error("GraphQL query resulted in errors.");
  }

  return json.data.Replies.docs;
}

export default getReplies;
