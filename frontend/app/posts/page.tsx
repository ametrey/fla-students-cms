import getPosts from "@/api/getPosts";

import Posts from "@/app/_components/Posts";
import { getMeUser } from "../_utilities/getMeUser";

export default async function PostsPage() {
  // await getMeUser({
  //   nullUserRedirect: `/login?error=${encodeURIComponent(
  //     "You must be logged in to access your account.",
  //   )}&redirect=${encodeURIComponent("/account")}`,
  // });
  const posts = await getPosts();
  // console.log(posts);
  // console.log(posts[0].pdf.url);

  return <Posts />;
}
