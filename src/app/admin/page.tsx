import { AdminView } from "@/components/AdminView";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin",
  description: "Hell Fight reviews admin",
};

export default function AdminPage() {
  return (
    <div className="min-h-full flex-1 bg-[#050505]">
      <AdminView />
    </div>
  );
}
