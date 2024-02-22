import getPosts from "@/api/getPosts";
import PDFComponent from "@/app/_components/PDFComponent";
import PostCardIterator from "./_components/Posts";
import Posts from "./_components/Posts";

export default async function Home() {
  const posts = await getPosts();
  // console.log(posts);
  // console.log(posts[0].pdf.url);

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div>
        <Posts />

        {/* <ul className="grid list-disc gap-6 text-left md:grid-cols-2 md:gap-10 lg:gap-16 xl:grid-cols-3 xl:gap-20">
          {posts.map((post) => (
            <li key={post.id} className="list-none">
              <p>{post.title}</p>
              <p>{post.description}</p>
            </li>
          ))}
        </ul>
        <PDFComponent url={process.env.BACKEND_URL + posts[0].pdf.url} /> */}
      </div>
    </main>
  );
}
