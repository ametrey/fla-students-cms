import getPosts from "@/api/getPosts";

import Posts from "@/app/_components/Posts";

export default async function Home() {
  const posts = await getPosts();
  // console.log(posts);
  // console.log(posts[0].pdf.url);

  return <Posts />;
}
