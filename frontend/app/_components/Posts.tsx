import getPosts from "@/api/getPosts";
import PostCardIterator from "./PostCardIterator";

const Posts = async () => {
  const posts = await getPosts();

  return (
    <section className="px-10 py-10 2xl:px-20">
      <PostCardIterator data={posts} />
      {/* {data.hasNextPage === true ? (
        <MorePosts initialCursor={data.endCursor} category={category} />
      ) : (
        <div className="flex justify-center py-8">
          <p>No More Posts to Load</p>
        </div>
      )} */}
    </section>
  );
};

export default Posts;
