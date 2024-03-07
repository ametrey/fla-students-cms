import { GraphQLResponse, Post } from "@/types/types"; // Ajusta la ruta de importación según tu estructura de archivos

async function getPosts(token: string): Promise<Post[]> {
  const endpoint = process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT || "";
  console.log("endpoint: ", endpoint);

  const graphQLQuery = `
      query GetPosts {
        Posts (sort: "title") {
          docs {
            id
            title
            slug
            description
            pdf {
              id
              url
            }
            image {
              id
              url
            }
          }
        }
      }
    `;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      // Si necesitas autenticación, añade aquí tu cabecera de autorización.
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
    body: JSON.stringify({ query: graphQLQuery }),
  });

  if (!response.ok) {
    console.error("Failed to fetch API:", response.statusText);
    throw new Error("Network response was not ok.");
  }

  const json: GraphQLResponse = await response.json();

  if (json.errors) {
    console.error("GraphQL Errors:", json.errors);
    throw new Error("GraphQL query resulted in errors.");
  }

  const posts = json.data.Posts.docs;
  return posts;
}

export default getPosts;
