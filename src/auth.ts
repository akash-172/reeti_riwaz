import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import User from "@/model/User";
import { loginSchema } from "@/schemas/authSchema";

class InvalidCredentialsError extends CredentialsSignin {
  code = "Invalid credentials";
}
class AttemptLimitError extends CredentialsSignin {
  code = "Too many attempts";
}
class UserNotVerifiedError extends CredentialsSignin {
  code = "User not verified. Try signing up again";
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  session: {
    strategy: "jwt",
  },
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        const result = loginSchema.safeParse(credentials);
        if (!result.success) {
          throw new InvalidCredentialsError();
        }

        const { email, password } = result.data;
        const user = await User.findOne({ email: email });

        if (!user) {
          throw new InvalidCredentialsError();
        }

        const currentTime = new Date();
        if (user.loginAttempts > 3) {
          if (
            user.lastLoginAttempt === null ||
            (user.lastLoginAttempt &&
              currentTime.getTime() - user.lastLoginAttempt.getTime() <
                30 * 60 * 1000)
          ) {
            await user.save();
            throw new AttemptLimitError();
          }
        }

        if (user.isVerified === false) {
          throw new UserNotVerifiedError();
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
          await user.save();
          throw new InvalidCredentialsError();
        }

        user.lastLogin = new Date();
        user.loginAttempts = 0;
        await user.save();
        return {
          id: (user._id as string).toString(),
          name: user.name,
          email: user.email,
        };
      },
    }),
  ],
  pages: {
    signIn: "/signin",
  },
});
