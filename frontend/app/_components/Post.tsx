import getPost from "@/api/getPost";
import PDFComponent from "./PDFComponent";
import Image from "next/image";
import DOMPurify from "isomorphic-dompurify";

const sanitize = DOMPurify.sanitize;
const trimExcerpt = (text: string, length: number) => {
  if (text.length > length) {
    return text.substring(0, length) + "...";
  }
  return text;
};

const Post = async (props: { params: { uri: string } }) => {
  // console.log("POST", props.params.uri);
  const post = await getPost(props.params.uri);

  return (
    <section className="relative text-slate-800">
      <div className="image-half-viewport relative w-full">
        {/* Imagen */}
        {post[0].image && (
          <Image
            src={process.env.BACKEND_URL + post[0].image.url}
            fill
            objectFit="cover"
            alt="Featured image"
            className="left-0 top-0 z-0 h-full w-full object-cover"
          />
        )}
        {/* Superposición que oscurece la imagen */}
        <div className="absolute bottom-0 left-0 right-0 top-0 z-10 bg-black bg-opacity-50 "></div>

        {/* Contenido sobre la imagen */}
        <div>
          <div className="absolute bottom-0 left-0 right-0 top-0 z-20 flex flex-col items-center justify-center gap-12 p-6 text-slate-200 ">
            <h1 className="text-2xl font-bold  uppercase lg:text-6xl">
              {post[0].title}
            </h1>
            <h2
              dangerouslySetInnerHTML={{
                __html: post[0].description,
              }}
              className="border-l-4 border-blue-500 px-4 text-base lg:text-2xl"
            ></h2>
          </div>
        </div>
      </div>
      <div className="relative z-30">
        <PDFComponent url={process.env.BACKEND_URL + post[0].pdf.url} />
      </div>
      <div>
        <ul className="grid list-disc gap-6 text-left md:grid-cols-2 md:gap-10 lg:gap-16 xl:grid-cols-3 xl:gap-20 ">
          {post[0].comments.map((comments) => (
            // <Suspense key={post.slug} fallback={<Loading />}>
            <li key={comments.id} className="list-none">
              {comments.content}
            </li>
            // </Suspense>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Post;
