import getPosts from "@/api/getPosts";

import { LoginForm } from "./_components/LoginForm";

export default async function Home() {
  // console.log(posts);
  // console.log(posts[0].pdf.url);

  return (
    <section>
      <h1>Log in</h1>
      <LoginForm />
    </section>
  );
}
