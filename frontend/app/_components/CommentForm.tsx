"use client";

import React, { useState } from "react"; // Asegúrate de actualizar con la ruta correcta

type CommentsFormProps = {
  postId: string;
  onAddComment: () => void; // Definimos la propiedad 'data' para pasar el array de comentarios
};

const CommentForm = ({ postId, onAddComment }: CommentsFormProps) => {
  const [comment, setComment] = useState("");
  const [author, setAuthor] = useState(""); // Asegúrate de que este sea el ID correcto

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await fetch("http://localhost:3001/api/comment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // Si necesitas pasar el token en la solicitud, deberías agregarlo aquí.
          // Por ejemplo: Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ postId, content: comment, author }),
      });

      if (!response.ok) {
        throw new Error(
          `Error en la respuesta de la red: ${response.statusText}`,
        );
      }

      const newComment = await response.json();
      console.log("Comentario creado con éxito:", newComment);
      // Limpia el formulario aquí si es necesario
      setComment("");
      setAuthor("");
    } catch (error) {
      console.error("Error al crear el comentario:", error);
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
