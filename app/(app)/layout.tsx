import NavBar from "@/components/layout/NavBar";
import Sidebar from "@/components/layout/Sidebar";
import { ChatProvider } from "@/context/ChatContext";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <ChatProvider>
      <div className="flex h-dvh overflow-hidden flex-col md:flex-row">
        <Sidebar />

        <main className="flex-1 min-w-0 overflow-y-auto">{children}</main>

        <NavBar />
      </div>
    </ChatProvider>
  );
}
