// app/(protected)/layout.tsx
import { Suspense, type ReactNode } from "react";
import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth";
import NavBar from "@/components/layout/NavBar";
import Sidebar from "@/components/layout/Sidebar";
import { ChatProvider } from "@/context/ChatContext";
import { PostModalProvider } from "@/context/PostModalContext";

async function AuthGate({ children }: { children: ReactNode }) {
  const user = await getUser();
  if (!user) redirect("/login");
  return <>{children}</>;
}

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <AuthGate>
        <ChatProvider>
          <PostModalProvider>
            <div className="flex h-dvh overflow-hidden flex-col md:flex-row">
              <Sidebar />
              <main className="flex-1 min-w-0 overflow-y-auto">{children}</main>
              <NavBar />
            </div>
          </PostModalProvider>
        </ChatProvider>
      </AuthGate>
    </Suspense>
  );
}
