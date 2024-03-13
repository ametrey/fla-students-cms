// CommentsComponent.tsx
import React from "react";
import { Comment } from "@/types/types";
import RepliesComponent from "./RepliesComponent";
import formattedDate from "@/lib/formatDate";

type CommentsProps = {
  comments: Comment[]; // Definimos la propiedad 'data' para pasar el array de comentarios
};

const CommentsComponent = ({ comments }: CommentsProps) => {
  return (
    <ul className="flex flex-col divide-y-2 text-base">
      {comments.map(
        (
          comment: Comment, // Usamos 'data' para mapear los comentarios
        ) => (
          <li key={comment.id} className="list-none pl-4 pt-4">
            <div className=" pb-4">
              <p className="font-bold">Pregunta/Comentario de:</p>
              <p className="capitalize">{comment.author}</p>
              <p className="">Fecha: {formattedDate(comment.createdAt)}</p>
              <p className=""> {comment.content}</p>
            </div>
            <div className="pl-16">
              <h1 className="font-bold">Respuesta/s:</h1>
              <RepliesComponent comment={comment} />
            </div>
          </li>
        ),
      )}
    </ul>
  );
};

export default CommentsComponent;
