import { Post } from "@/types/types";
import { cookies } from "next/headers";

async function getPosts(slug: string): Promise<Post[]> {
  const endpoint = process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT || "";
  const cookieStore = cookies();
  const token = cookieStore.get("payload-token")?.value;

  const graphQLQuery = `
      query GetPosts($slug: String!) {
        Posts(where: { slug: { equals: $slug } }) {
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
            comments {
              id
              content
              author
              createdAt
            }
          }
        }
      }
    `;

  const response = await fetch(endpoint, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      // Si necesitas autenticación, añade aquí tu cabecera de autorización.
      Authorization: `JWT ${token}`,
    },
    cache: "no-store",
    body: JSON.stringify({ query: graphQLQuery, variables: { slug } }),
  });

  if (!response.ok) {
    // Si la solicitud no fue exitosa, maneja el error aquí.
    console.error("Failed to fetch API:", response.statusText);
    throw new Error("Network response was not ok.");
  }

  // Extrae el cuerpo de la respuesta como JSON.
  const json = await response.json();

  if (json.errors) {
    console.error("GraphQL Errors:", json.errors);
    throw new Error("GraphQL query resulted in errors.");
  }

  // Devuelve los datos extraídos, por ejemplo, los posts.
  const posts = json.data.Posts.docs;
  return posts;
}

export default getPosts;
