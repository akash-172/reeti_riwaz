"use server";

import { signIn } from "@/auth";
import dbConnect from "@/lib/dbConnect";
import User from "@/model/User";
import {
  loginSchema,
  signUpSchema,
  verifyOTPActionSchema,
} from "@/schemas/authSchema";
import bcrypt from "bcryptjs";
import { CredentialsSignin } from "next-auth";
import { z } from "zod";

export async function credentialLogin(formData: z.infer<typeof loginSchema>) {
  try {
    const result = loginSchema.safeParse(formData);
    if (!result.success) {
      return { success: false, error: "Invalid credentials format" };
    }
    const { email, password } = result.data;
    await dbConnect();
    await signIn("credentials", { email, password, redirect: false });

    return { success: true, message: "Login Successful" };
  } catch (error) {
    console.log(error);
    if (error instanceof CredentialsSignin) {
      return { success: false, error: error.code };
    } else {
      return { success: false, error: "Internal Server Error" };
    }
  }
}

export async function signUpAction(formData: Zod.infer<typeof signUpSchema>) {
  try {
    await dbConnect();
    const result = signUpSchema.safeParse(formData);
    if (!result.success) {
      return { success: false, error: "Enter valid details" };
    }

    const { name, email, password } = result.data;
    const existingUser = await User.findOne({ email });

    const currentTime = new Date();
    const expiryTime = new Date(currentTime.getTime() + 2 * 60 * 60 * 1000);
    const verificationCode = Math.floor(Math.random() * 900000) + 100000;
    console.log(verificationCode);

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    if (existingUser) {
      if (existingUser.isVerified) {
        return {
          success: false,
          error: "Account already exists. Try Sign In.",
        };
      } else {
        existingUser.name = name;
        existingUser.password = hashedPassword;
        existingUser.verificationCode = verificationCode.toString();
        existingUser.verifyCodeExpiry = expiryTime;

        await existingUser.save();
        return { success: true, email: email };
      }
    }

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      verificationCode,
      verifyCodeExpiry: expiryTime,
    });

    await newUser.save();

    return { success: true, email: email };
  } catch (error) {
    console.log(error);
    return { success: false, error: "Internal server error" };
  }
}

export async function verifyOTPAction({
  email,
  otp,
}: {
  email: string;
  otp: string;
}) {
  console.log(email, otp);
  await dbConnect();
  const result = verifyOTPActionSchema.safeParse({ email, otp });
  if (!result.success) {
    console.log(result.error);
    return { success: false, error: result.error.format() };
  }

  const user = await User.findOne({ email });
  if (!user) {
    console.log("user not found");
    return { success: false, error: "User not found. Please sign up." };
  }
  if (user?.isVerified) {
    console.log("user already exists");
    return { success: true, message: "User already verified" };
  }

  const currentTime = new Date();

  if (
    !user.verificationCode ||
    (user.verifyCodeExpiry &&
      user.verifyCodeExpiry?.getTime() < currentTime.getTime()) ||
    (user.verificationCode && user.verificationCode !== otp)
  ) {
    console.log("Verification code is wrong or expired");
    return { success: false, message: "Verification code is wrong or expired" };
  }

  user.isVerified = true;
  user.verificationCode = null;
  user.verifyCodeExpiry = null;
  await user.save();
  console.log("Success");
  return { success: true, message: "User registed successfully" };
}
