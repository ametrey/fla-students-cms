// RepliesComponent.tsx
import React from "react";
import { Comment, Reply } from "@/types/types";
import getReplies from "@/api/getReplies";
import formattedDate from "@/lib/formatDate";

type RepliesProps = {
  comment: Comment; // Definimos la propiedad 'data' para pasar el array de comentarios
};

const RepliesComponent = async ({ comment }: RepliesProps) => {
  const replies = await getReplies(comment.id);
  return (
    <ul className="flex flex-col ">
      {replies.map(
        (
          reply: Reply, // Usamos 'data' para mapear los comentarios
        ) => (
          <li key={reply.id} className="list-none pb-4">
            <p className="">Profesor/a: {reply.author}</p>
            <p className="">Fecha: {formattedDate(reply.createdAt)}</p>
            <p className="">{reply.content}</p>
          </li>
        ),
      )}
    </ul>
  );
};

export default RepliesComponent;
