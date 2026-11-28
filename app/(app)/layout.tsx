import NavBar from "@/components/layout/NavBar";
import Sidebar from "@/components/layout/Sidebar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar />
      <main className="flex-1 h-screen overflow-hidden">{children}</main>
      <NavBar />
    </div>
  );
}
