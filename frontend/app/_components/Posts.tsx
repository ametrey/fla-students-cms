import getPosts from "@/api/getPosts";
import PostCardIterator from "./PostCardIterator";

const Posts = async () => {
  const posts = await getPosts();

  return (
    <section className="flex justify-center min-h-screen">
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
    </section>
  );
};

export default Posts;
