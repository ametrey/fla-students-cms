import { cookies } from "next/headers";

// Assuming `Comment` is correctly typed to match the expected response for the created comment.
import { Comment } from "@/types/types";

async function createComment(
  postId: string,
  content: string,
  author: string,
): Promise<Comment> {
  const endpoint = process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT || "";
  const cookieStore = cookies();
  const token = cookieStore.get("payload-token")?.value;

  const graphQLQuery = `
    mutation AddComment($postId: String!, $content: String!, $author: String!) {
      createComment(data: {
        post: $postId,
        content: $content,
        author: $author
      }) {
        id
        content
        author
        createdAt
        post {
          id
        }
      }
    }
  `;

  const variables = {
    postId,
    content,
    author,
  };

  const response = await fetch(endpoint, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`, // Changed from JWT to Bearer as it is more common in auth headers
    },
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

  // The mutation creates a single comment, so return just that comment.
  // Assuming the response shape matches your mutation, and the mutation is named `createComment`.
  return json.data.createComment;
}

export default createComment;
