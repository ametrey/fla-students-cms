import getPost from "@/api/getPost";
import PDFComponent from "./PDFComponent";

const Post = async (props) => {
  const post = await getPost(props.params.uri);
  console.log(post[0].title);
  return (
    <section className="relative text-slate-100">
      <div>
        <p>{post[0].title}</p>
        <p>{post[0].description}</p>
        <PDFComponent url={process.env.BACKEND_URL + post[0].pdf.url} />
      </div>
    </section>
  );
};

export default Post;
