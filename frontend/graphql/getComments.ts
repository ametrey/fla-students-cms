import { Comment } from "@/types/types";

async function getComments(
  postId: string | null,
  token: string,
): Promise<Comment[]> {
  const endpoint = process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT || "";
  // const cookieStore = cookies();
  // const token = cookieStore.get("payload-token")?.value;

  const graphQLQuery = `
      query GetComments($postId: JSON!) {
          Comments(where: { post: { equals: $postId } }, sort: "-createdAt", limit: 500) {
            docs {
              id
              content
              author
              updatedAt
              createdAt
            }
          }
        }
    `;

  // postId should be a string since that's the type expected by your GraphQL API for an ID.
  const variables = {
    postId,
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

  return json.data.Comments.docs;
}

export default getComments;
