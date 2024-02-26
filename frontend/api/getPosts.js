async function getPosts() {
  const endpoint = process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT || "";

  const graphQLQuery = `
      query GetPosts {
        Posts {
          docs {
            id
            title
            slug
            description
            pdf {
              id
              url
            }
            featuredImage {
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
    },
    cache: "no-store",
    body: JSON.stringify({ query: graphQLQuery }),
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
