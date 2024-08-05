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
    setComments((prevComments) => [newComment, ...prevComments]);
  };

  return (
    <section className="my-8">
      <h1 className="pb-5 text-2xl font-bold">Preguntas y Comentarios</h1>

      <h2 className="mb-3 text-xl font-bold">Formulario de preguntas:</h2>
      <CommentForm postId={postId} onAddComment={addCommentToState} />

      <ul className="divide-y divide-gray-200 text-base">
        {comments.map((comment: Comment) => (
          <li key={comment.id} className="pt-4">
            <div className="mb-4">
              <p className="font-semibold">Pregunta/Comentario de:</p>
              <p className="capitalize">{comment.author}</p>
              <p>Fecha: {formattedDate(comment.createdAt)}</p>
              <p>{comment.content}</p>
            </div>
            <div className="pl-8">
              <h3 className="font-semibold">Respuesta/s:</h3>
              {/* <RepliesComponent comment={comment} /> */}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default CommentsComponent;
