import { CollectionConfig } from "payload/types";
import adminsAndUser from "./access/adminsAndUser";
import { admins } from "./access/admins";
import { checkRole } from "./access/checkRole";
import login from "payload/dist/auth/operations/login";
import { loginAfterCreate } from "./hooks/loginAfterCreate";
import { protectRoles } from "./hooks/protectRoles";
import { anyone } from "./access/anyone";

const Users: CollectionConfig = {
  slug: "users",
  auth: {
    tokenExpiration: 3800,
    cookies: {
      sameSite: "none",
      secure: true,
      domain: process.env.COOKIE_DOMAIN,
    },
  },
  admin: {
    useAsTitle: "email",
  },
  access: {
    read: adminsAndUser,
    create: anyone,
    update: adminsAndUser,
    delete: admins,
    admin: ({ req: { user } }) => checkRole(["admin"], user),
  },
  hooks: {
    afterChange: [loginAfterCreate],
  },
  fields: [
    {
      name: "firstName",
      type: "text",
    },
    {
      name: "lastName",
      type: "text",
    },
    {
      name: "roles",
      type: "select",
      hasMany: true,
      saveToJWT: true,
      hooks: {
        beforeChange: [protectRoles],
      },
      options: [
        {
          label: "Admin",
          value: "admin",
        },
        {
          label: "User",
          value: "user",
        },
      ],
    },
  ],
};

export default Users;
