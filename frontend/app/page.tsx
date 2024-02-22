import getPosts from "@/api/getPosts";
import PDFComponent from "@/app/_components/PDFComponent";
import PostCardIterator from "./_components/Posts";
import Posts from "./_components/Posts";

export default async function Home() {
  const posts = await getPosts();
  // console.log(posts);
  // console.log(posts[0].pdf.url);

  return <Posts />;
}
