"use client";

import React, { useState } from "react"; // Asegúrate de actualizar con la ruta correcta

type CommentsFormProps = {
  postId: string;
  onAddComment: (newComment: Comment) => void; // Asegúrate de que esta función acepte un parámetro de tipo Comment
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
      onAddComment(newComment); // Asegúrate de llamar a esta función
    } catch (error) {
      console.error("Error al crear el comentario:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="mb-4">
        <label htmlFor="author" className="mb-2 block text-sm font-bold">
          Autor:
        </label>
        <input
          id="author"
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          className="text-grey-darker w-full appearance-none rounded border px-3 py-2 shadow"
          required
        />
      </div>
      <div className="mb-6">
        <label htmlFor="comment" className="mb-2 block text-sm font-bold">
          Pregunta/comentario:
        </label>
        <textarea
          id="comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="text-grey-darker w-full appearance-none rounded border px-3 py-2 shadow"
          required
        />
      </div>
      <button
        type="submit"
        className="focus:shadow-outline rounded bg-emerald-700 px-4 py-2 font-bold text-white hover:bg-emerald-600 focus:outline-none"
      >
        Enviar
      </button>
    </form>
  );
};

export default CommentForm;
