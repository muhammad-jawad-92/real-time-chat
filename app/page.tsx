import { redirect } from "next/navigation";
import { auth, signOut } from "@/auth";

export default async function Home() {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-4">
        <p className="text-sm text-foreground opacity-40 font-mono">
          work in progress
        </p>
        <p className="text-xs text-foreground opacity-25">
          {session.user?.email}
        </p>
        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/login" });
          }}
        >
          <button
            type="submit"
            className="text-xs text-foreground opacity-30 hover:opacity-60 transition-opacity"
          >
            Sign out
          </button>
        </form>
      </div>
    </div>
  );
}
