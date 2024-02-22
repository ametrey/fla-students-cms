import Post from "@/app/_components/Post";

export default function PostDetails({ params }) {
  console.log(params);
  return (
    <>
      <Post params={params} />;
    </>
  );
}
