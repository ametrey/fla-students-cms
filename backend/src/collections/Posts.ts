import { CollectionConfig } from 'payload/types'
import slugify from 'slugify'
import { admins } from './access/admins'
import { checkRole } from './access/checkRole'
import adminsAndUser from './access/adminsAndUser'

const Post: CollectionConfig = {
  slug: 'posts', // Identificador único para la colección
  admin: {
    useAsTitle: 'title', // Define qué campo usar como título en el administrador
  },
  access: {
    read: adminsAndUser,
    create: admins,
    update: admins,
    delete: admins,
    admin: ({ req: { user } }) => checkRole(['admin'], user),
  },
  hooks: {
    beforeChange: [
      ({ data }) => {
        if (data.title && !data.slug) {
          return {
            ...data,
            slug: slugify(data.title, { lower: true, strict: true }), // Esto generará un slug a partir del título
          }
        }

        return data
      },
    ],
  },
  fields: [
    {
      name: 'title', // Campo para el título del post
      type: 'text', // Tipo de dato para el título
      required: true, // Hace que el campo sea obligatorio
    },
    {
      name: 'slug', // Agrega un nuevo campo 'slug'
      type: 'text',
      unique: true, // Esto asegura que cada slug sea único
      admin: {
        readOnly: true, // Esto hace que el campo sea de solo lectura en el panel de administración
      },
    },
    {
      name: 'description', // Campo para la descripción del post
      type: 'textarea', // Tipo de dato para la descripción, permite texto multilínea
      required: true, // Hace que el campo sea obligatorio
    },
    {
      name: 'pdf', // Campo para el archivo PDF
      type: 'upload', // Tipo de dato para la carga de archivos
      relationTo: 'media', // Se relaciona con la colección de medios para gestionar archivos
      required: true, // Hace que el campo sea obligatorio
    },
    {
      name: 'image', // Campo para la imagen destacada
      label: 'image', // Etiqueta que aparecerá en el panel de administración
      type: 'upload', // Tipo de dato para la carga de archivos
      relationTo: 'media', // Se relaciona con la colección de medios para gestionar archivos
      required: false, // Puedes hacerlo opcional o requerido según tus necesidades
    },
    {
      name: 'comments',
      type: 'relationship',
      relationTo: 'comments',
      hasMany: true, // Esto indica que un post puede tener muchos comentarios.
    },
  ],
}

export default Post
