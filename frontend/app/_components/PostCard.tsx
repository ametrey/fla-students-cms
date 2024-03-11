import DOMPurify from "isomorphic-dompurify";
import Image from "next/image";
import Link from "next/link";
import NoImage from "@/public/media/NOIMAGEBK.webp";
import { Post } from "@/types/types";

interface PostCardProps {
  data: Post;
}

const sanitize = DOMPurify.sanitize;
const trimExcerpt = (text: string, length: number) => {
  if (text.length > length) {
    return text.substring(0, length) + "...";
  }
  return text;
};

const PostCard: React.FC<PostCardProps> = ({ data }) => {
  console.log(process.env.BACKEND_URL + data.image.url);
  const imageUrl = data.image
    ? `${process.env.BACKEND_URL}${data.image.url}`
    : NoImage;
  console.log(imageUrl);
  return (
    <Link className="flex h-full" href={`/posts/${data.slug}`}>
      <div
        className={`flex w-full flex-col items-center overflow-hidden rounded-lg  text-slate-700 shadow-xl `}
      >
        <div className="relative w-full pt-[50%] sm:pt-[40%] md:pt-[60%] lg:pt-[50%]">
          {data.image ? (
            <Image
              src={imageUrl}
              fill
              style={{ objectFit: "cover" }}
              alt="Featured image"
              className="left-0 top-0 h-full w-full object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <Image
              src={NoImage}
              fill
              style={{ objectFit: "cover" }}
              alt="Featured image"
              className="left-0 top-0 h-full w-full object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          )}
        </div>
        <div className="flex w-full flex-col p-4">
          <div className="md:min-h-[4rem]">
            <h1 className="text-left text-base font-semibold uppercase tracking-wider md:text-xl lg:text-2xl">
              {data.title}
            </h1>
          </div>
          <div className="mb-4 mt-2 text-xs">
            {/* {new Date(data.date).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })} */}
          </div>
          <div
            dangerouslySetInnerHTML={{
              __html: sanitize(trimExcerpt(data.description, 100)), // Cambia 100 por la longitud deseada
            }}
            className="flex-grow text-left text-sm sm:text-base md:text-base lg:text-lg"
          ></div>

          <ul className="flex justify-center gap-2 pt-4 text-left">
            {/* {data.categories.edges.map((category, index) => (
              <li key={index} className="my-2">
                <span className="rounded-md bg-slate-700 p-1 px-2 text-sm text-slate-200">
                  {category.node.name}
                </span>
              </li>
            ))} */}
          </ul>
        </div>
      </div>
    </Link>
    // </div>
  );
};

export default PostCard;
