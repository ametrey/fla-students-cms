"use client";

import React, { useState } from "react";
import createComment from "@/api/postComment"; // Asegúrate de actualizar con la ruta correcta

const postId = "65e7647a029b0fc52f9ec7d5";

const CommentForm = ({}) => {
  const [comment, setComment] = useState("");
  const [author, setAuthor] = useState("");

  const handleSubmit = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    try {
      const newComment = await createComment(postId, comment, author);
      console.log("Comentario creado con éxito:", newComment);
      // Aquí puedes manejar lo que sucede después de un envío exitoso,
      // como limpiar el formulario o actualizar el estado de la lista de comentarios.
    } catch (error) {
      console.error("Error al crear el comentario:", error);
      // Manejar el error de envío aquí.
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="author">Author:</label>
      <input
        id="author"
        type="text"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        required
      />

      <label htmlFor="comment">Comment:</label>
      <textarea
        id="comment"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        required
      />

      <button type="submit">Submit Comment</button>
    </form>
  );
};

export default CommentForm;
