import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import prisma from "@/lib/prisma";
import { createAuthMiddleware, APIError } from "better-auth/api";

import { registerSchema } from "./validation";

interface RegisterErrorsI {
  field: string;
  message: string;
}

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  trustedOrigins: [
    "http://localhost:3000",
    "https://aetherrealm.vercel.app",
  ],
  emailAndPassword: {
    enabled: true,
  },
  user: {
    additionalFields: {
      exp: {
        type: "number",
        input: false,
      },
      gold: {
        type: "number",
        input: false,
      },
      skillChance: {
        type: "number",
        input: false,
      },
      skillExp: {
        type: "number",
        input: false,
      },
      skillGold: {
        type: "number",
        input: false,
      },
    },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path === "/sign-up/email") {
        const { name, email, password } = ctx.body;

        const registerErrors: RegisterErrorsI[] = [];

        const parsedRegister = registerSchema.safeParse({
          username: name,
          email,
          password,
        });

        if (!parsedRegister.success) {
          parsedRegister.error.issues.forEach((issue) => {
            registerErrors.push({
              field: issue.path[0] as string,
              message: issue.message,
            });
          });
        }

        if (parsedRegister.success) {
          const [existingName, existingEmail] = await Promise.all([
            prisma.user.findFirst({
              where: {
                name: {
                  equals: name,
                  mode: "insensitive",
                },
              },
            }),
            prisma.user.findUnique({
              where: { email },
            }),
          ]);

          if (existingName) {
            registerErrors.push({
              field: "username",
              message: "This username is already used by other player.",
            });
          }

          if (existingEmail) {
            registerErrors.push({
              field: "email",
              message: "This email is already registered.",
            });
          }
        }

        if (registerErrors.length > 0) {
          throw new APIError("BAD_REQUEST", {
            errors: registerErrors,
          });
        }
      }
    }),
  },
});
