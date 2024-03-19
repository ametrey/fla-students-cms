import getPosts from "@/graphql/getPosts";
import PostCardIterator from "./PostCardIterator";
import { cookies, headers } from "next/headers";

const Posts = async () => {
  const cookieStore = cookies();
  const token = cookieStore.get("payload-token")?.value;
  const posts = await getPosts(token);
  // const posts = await fetch("http://localhost:3001/api/posts", {
  //   headers: headers(),
  // });
  // console.log(posts.json());

  return (
    <section className="flex h-1/3 justify-center pt-10">
      <div className="w-2/3">
        <PostCardIterator data={posts} />
        {/* {data.hasNextPage === true ? (
        <MorePosts initialCursor={data.endCursor} category={category} />
        ) : (
          <div className="flex justify-center py-8">
          <p>No More Posts to Load</p>
          </div>
        )} */}
      </div>
      <div></div>
    </section>
  );
};

export default Posts;
