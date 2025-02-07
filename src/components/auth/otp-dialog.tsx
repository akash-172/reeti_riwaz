"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { verifyOTPAction } from "@/actions/authActions";
import { useState } from "react";
import { useRouter } from "next/navigation";

const FormSchema = z.object({
  pin: z.string().min(6, {
    message: "Your one-time password must be 6 characters.",
  }),
});

export function InputOTPForm({ email }: { email: string }) {
  const router = useRouter();
  const [otpError, setOtpError] = useState("");
  const [pending, setPending] = useState(false);
  const [otpEnteredCount, setOtpEnteredCount] = useState(0);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      pin: "",
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setPending(true);
    setOtpEnteredCount((prev) => prev + 1);
    try {
      const response = await verifyOTPAction({ email, otp: data.pin });
      if (response.success) {
        router.push("/signin");
      } else {
        if (otpEnteredCount > 3) {
          router.push("/");
        }
        setOtpError("Wrong OTP. Try again");
        setPending(false);
      }
    } catch (error) {
      console.log(error);
      setOtpError("Something went wrong");
      setPending(false);
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full flex flex-col justify-center items-center space-y-6"
      >
        <FormField
          control={form.control}
          name="pin"
          render={({ field }) => (
            <FormItem>
              <FormLabel>One-Time Password</FormLabel>
              <FormControl>
                <InputOTP maxLength={6} {...field}>
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </FormControl>
              <FormDescription>
                Please enter the one-time password sent to your phone.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button className="w-full max-w-xs" type="submit" disabled={pending}>
          Submit
        </Button>
        {otpError && <span className="text-red-500">{otpError}</span>}
      </form>
    </Form>
  );
}
