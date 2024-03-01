export type PDF = {
  id: string;
  url: string;
};

export type Image = {
  id: string;
  url: string;
};

export type Post = {
  id: string;
  title: string;
  slug: string;
  description: string;
  pdf: PDF;
  image: Image;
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
