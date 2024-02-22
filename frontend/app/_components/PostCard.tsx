import DOMPurify from "isomorphic-dompurify";
import Image from "next/image";
import Link from "next/link";
import NoImage from "public/img/NOIMAGEBK.webp";

const sanitize = DOMPurify.sanitize;
const trimExcerpt = (text: string, length: number) => {
  if (text.length > length) {
    return text.substring(0, length) + "...";
  }
  return text;
};

const PostCard = ({ data }) => {
  return (
    <Link className="flex" href={`/post/${data.slug}`}>
      <div
        className={`flex flex-col items-center overflow-hidden rounded-lg  text-slate-700 shadow-xl dark:bg-gray-800 dark:text-slate-300`}
      >
        <div className="flex flex-grow flex-col p-4">
          <div className="md:min-h-[4rem]">
            <h1 className="text-left text-base font-semibold tracking-wider dark:text-slate-200 md:text-xl lg:text-2xl">
              {data.title}
            </h1>
          </div>
          <div
            dangerouslySetInnerHTML={{
              __html: sanitize(trimExcerpt(data.description, 100)), // Cambia 100 por la longitud deseada
            }}
            className="flex-grow text-left text-sm sm:text-base md:text-base lg:text-lg"
          ></div>
        </div>
      </div>
    </Link>
    // </div>
  );
};

export default PostCard;
