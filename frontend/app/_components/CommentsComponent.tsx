"use client";

import { Comment } from "@/types/types";
import RepliesComponent from "./RepliesComponent";
import formattedDate from "@/lib/formatDate";
import CommentForm from "./CommentForm";
import React, { useEffect, useState } from "react";

type CommentsProps = {
  postId: string; // Definimos la propiedad 'data' para pasar el array de comentarios
};

const CommentsComponent = ({ postId }: CommentsProps) => {
  const [comments, setComments] = useState([]);
  console.log(comments);

  useEffect(() => {
    const loadComments = async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/api/comments?postId=${postId}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              // Asegúrate de incluir aquí el token si es necesario
            },
          },
        );
        if (!response.ok) {
          throw new Error("Response not OK");
        }
        const fetchedComments = await response.json();
        setComments(fetchedComments);
      } catch (error) {
        console.error("Error fetching comments:", error);
      }
    };
    loadComments();
  }, [postId]);

  const addCommentToState = (newComment) => {
    setComments((prevComments) => [...prevComments, newComment]);
  };

  return (
    <section>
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
                {/* <RepliesComponent comment={comment} /> */}
              </div>
            </li>
          ),
        )}
      </ul>
      <div>
        <CommentForm postId={postId} onAddComment={addCommentToState} />
      </div>
    </section>
  );
};

export default CommentsComponent;
