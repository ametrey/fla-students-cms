import { CollectionConfig } from 'payload/types'
import { admins } from './access/admins'
import adminsAndUser from './access/adminsAndUser'
import { checkRole } from './access/checkRole'

const Replies: CollectionConfig = {
  slug: 'replies',
  fields: [
    {
      name: 'content',
      type: 'textarea',
      required: true,
    },
    {
      name: 'author',
      type: 'text',
      required: true,
    },
    {
      name: 'comment',
      type: 'relationship',
      relationTo: 'comments',
      required: true,
    },
  ],
  access: {
    create: admins, // Esto permite que tanto administradores como usuarios puedan crear comentarios.
    read: adminsAndUser, // Esto permite que cualquiera pueda leer los comentarios.
    update: admins, // Solo permite a los administradores editar comentarios.
    delete: admins, // Solo permite a los administradores eliminar comentarios.
    admin: ({ req: { user } }) => checkRole(['admin'], user),
  },
}

export default Replies
