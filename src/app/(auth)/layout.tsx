import { SessionProvider } from "next-auth/react";

export default async function authLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <SessionProvider>{children}</SessionProvider>
    </div>
  );
}
