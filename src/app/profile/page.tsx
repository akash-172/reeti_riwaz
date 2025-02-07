import Navbar from "@/components/navigation/Navbar";
import { Footer } from "@/components/home/Footer";
import { ProfileHeader } from "@/components/profile/profile-header";
import { ProfileTabs } from "@/components/profile/profile-tabs";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function ProfilePage() {
  const session = await auth();
  if (!session) {
    redirect("/api/auth/signin");
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-b from-secondary/50 to-background">
        <ProfileHeader user={session.user} />
        <div className="max-w-7xl mx-auto px-4 py-8 -mt-24">
          <ProfileTabs />
        </div>
      </main>
      <Footer />
    </>
  );
}
