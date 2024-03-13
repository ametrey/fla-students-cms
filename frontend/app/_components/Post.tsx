import getPost from "@/api/getPost";
import PDFComponent from "./PDFComponent";
import Image from "next/image";
import getComments from "@/api/getComments";
import CommentsComponent from "@/app/_components/CommentsComponent";
import CommentForm from "./CommentForm";

const Post = async (props: { params: { uri: string } }) => {
  const post = await getPost(props.params.uri);
  const postId = post[0].id;
  const comments = await getComments(postId);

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
          <div className="absolute bottom-0 left-0 right-0 top-0 z-20 flex flex-col items-center justify-center gap-12 text-slate-200 ">
            <h1 className="max-w-screen-lg text-2xl font-bold uppercase lg:text-6xl">
              {post[0].title}
            </h1>
            <h2
              dangerouslySetInnerHTML={{
                __html: post[0].description,
              }}
              className="max-w-screen-lg border-l-4 border-emerald-700 pl-6 text-base lg:text-2xl"
            ></h2>
          </div>
        </div>
      </div>
      <div className="relative z-30">
        <PDFComponent url={process.env.BACKEND_URL + post[0].pdf.url} />
      </div>

      <div className="m-auto max-w-screen-lg">
        <div className="border-t-4 border-emerald-700 p-4 pl-6 text-base lg:text-2xl">
          <h2 className="pb-5 font-bold">Preguntas y Comentarios</h2>
          <CommentsComponent comments={comments} />
        </div>
      </div>
      <div>
        <CommentForm />
      </div>
    </section>
  );
};

export default Post;
