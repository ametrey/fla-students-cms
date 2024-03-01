import { Post } from "@/types/types";
import PostCard from "./PostCard";

interface PostCardIteratorProps {
  data: Post[];
}

const PostCardIterator: React.FC<PostCardIteratorProps> = ({ data }) => {
  return (
    <ul className="grid list-disc gap-6 text-left md:grid-cols-2 md:gap-10 lg:gap-16 xl:grid-cols-3 xl:gap-20 ">
      {data.map((post) => (
        // <Suspense key={post.slug} fallback={<Loading />}>
        <li key={post.id} className="list-none">
          <PostCard data={post} />
        </li>
        // </Suspense>
      ))}
    </ul>
  );
};

export default PostCardIterator;
