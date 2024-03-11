import { CollectionConfig } from "payload/types";
import slugify from "slugify";

const Post: CollectionConfig = {
  access: {
    read: ({ req }) => {
      // Verifica si el request incluye un usuario
      console.log("REQ", req.user);
      if (req.user) {
        // Verifica si el usuario tiene el rol de "admin"
        return req.user.roles.includes("admin");
      }
      // Si no hay usuario autenticado o no es admin, no permite la lectura
      return false;
    },
  },

  slug: "posts", // Identificador único para la colección
  admin: {
    useAsTitle: "title", // Define qué campo usar como título en el administrador
  },
  hooks: {
    beforeChange: [
      ({ data }) => {
        if (data.title && !data.slug) {
          return {
            ...data,
            slug: slugify(data.title, { lower: true, strict: true }), // Esto generará un slug a partir del título
          };
        }

        return data;
      },
    ],
  },
  fields: [
    {
      name: "title", // Campo para el título del post
      type: "text", // Tipo de dato para el título
      required: true, // Hace que el campo sea obligatorio
    },
    {
      name: "slug", // Agrega un nuevo campo 'slug'
      type: "text",
      unique: true, // Esto asegura que cada slug sea único
      admin: {
        readOnly: true, // Esto hace que el campo sea de solo lectura en el panel de administración
      },
    },
    {
      name: "description", // Campo para la descripción del post
      type: "textarea", // Tipo de dato para la descripción, permite texto multilínea
      required: true, // Hace que el campo sea obligatorio
    },
    {
      name: "pdf", // Campo para el archivo PDF
      type: "upload", // Tipo de dato para la carga de archivos
      relationTo: "media", // Se relaciona con la colección de medios para gestionar archivos
      required: true, // Hace que el campo sea obligatorio
    },
    {
      name: "image", // Campo para la imagen destacada
      label: "image", // Etiqueta que aparecerá en el panel de administración
      type: "upload", // Tipo de dato para la carga de archivos
      relationTo: "media", // Se relaciona con la colección de medios para gestionar archivos
      required: false, // Puedes hacerlo opcional o requerido según tus necesidades
    },
  ],
};

export default Post;
