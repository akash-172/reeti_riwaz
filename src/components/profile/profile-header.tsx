// import { User } from "lucide-react";
import Image from "next/image";
import { signOut } from "@/auth";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
} from "../ui/dialog";
import { Button } from "../ui/button";

interface ProfileHeaderProps {
  user?: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({ user }) => {
  return (
    <div className="bg-primary/5 pt-12 pb-32">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-6">
          <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
            {/* <User className="h-12 w-12 text-primary" /> */}
            <Image
              src={user?.image || "/images/placeholder.png"}
              alt="user"
              width={96} // Match the container's dimensions (24 * 4)
              height={96}
              className="object-cover"
            />
          </div>
          <div>
            <h1 className="text-3xl font-bold">{user?.name || "Guest"}</h1>
            <p className="text-muted-foreground">
              {user?.email || "No email available"}
            </p>
            <p className="text-muted-foreground">Member since March 2024</p>
            <Dialog>
              <DialogTrigger className="px-3 py-1 rounded-md bg-red-500 text-white hover:bg-red-400">
                Logout
              </DialogTrigger>
              <DialogContent>
                <form
                  action={async () => {
                    "use server";
                    await signOut({ redirectTo: "/" });
                  }}
                >
                  {" "}
                  <p>Are you sure, you want to logout?</p>
                  <div className="flex gap-5 mt-5">
                    <DialogClose asChild>
                      <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button variant="destructive" type="submit">
                      Logout
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </div>
  );
};
