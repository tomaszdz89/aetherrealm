import { z } from "zod"

const usernameSchema = z
.string()
.min(3, "Username must be at least 3 characters.")
.max(10, "Username must be maximum 10 characters.")
.regex(/^[A-Z]?[a-z]+$/, "Only letters allowed. Capital letter allowed only at the beginning"
)

const passwordSchema = z
.string()
.regex(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,15}$/, "Use password with 8-15 characters, including at least 1 letter, 1 number and 1 special symbol."
)

export const registerSchema = z.object({
  username: usernameSchema,
  email: z.email("Invalid email format."),
  password: passwordSchema,
})

