import { Suspense, type ReactNode } from "react";
import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth";
import NavBar from "@/components/layout/NavBar";
import Sidebar from "@/components/layout/Sidebar";
import { ChatProvider } from "@/context/ChatContext";
import { PostModalProvider } from "@/context/PostModalContext";
import { getUserProfile } from "@/lib/userProfile";

async function AuthGate({ children }: { children: ReactNode }) {
  const user = await getUser();
  const userProfile = await getUserProfile(user?.username);

  if (!user) redirect("/login");
  const accent = userProfile?.accent ?? "#A78BFA";

  return (
    <ChatProvider>
      <PostModalProvider userProfile={userProfile}>
        <style>{`:root{--primary:${accent}}`}</style>

        <div className="flex h-dvh overflow-hidden flex-col md:flex-row">
          <Sidebar user={user} />
          <main className="flex-1 min-w-0 overflow-y-auto">{children}</main>
          <NavBar user={user} />
        </div>
      </PostModalProvider>
    </ChatProvider>
  );
}

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <AuthGate>{children}</AuthGate>
    </Suspense>
  );
}
