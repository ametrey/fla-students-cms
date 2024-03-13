export type PDF = {
  id: string;
  url: string;
};

export type Image = {
  id: string;
  url: string;
};

export type Comment = {
  id: string;
  content: string;
  author: string; // o `author: AuthorType` si tienes un tipo definido para el autor
  createdAt: string; // Asumiendo que guardas la fecha de creación como una cadena
  // Incluye cualquier otro campo relevante aquí
};

export type Comments = {
  Comments: {
    docs: Comment[];
  }; // Asumiendo que guardas la fecha de creación como una cadena
  // Incluye cualquier otro campo relevante aquí
};

export type Reply = {
  id: string;
  content: string;
  author: string; // o `author: AuthorType` si tienes un tipo definido para el autor
  createdAt: string; // Asumiendo que guardas la fecha de creación como una cadena
  // Incluye cualquier otro campo relevante aquí
};

export type Replies = {
  Comments: {
    docs: Reply[];
  }; // Asumiendo que guardas la fecha de creación como una cadena
  // Incluye cualquier otro campo relevante aquí
};

export type Post = {
  id: string;
  title: string;
  slug: string;
  description: string;
  pdf: PDF;
  image: Image;
  comments: Comment[];
};

export type PostsData = {
  Posts: {
    docs: Post[];
  };
};

export type GraphQLResponse = {
  data: PostsData;
  errors?: { message: string }[];
};
