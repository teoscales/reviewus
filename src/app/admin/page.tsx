import { AdminView } from "@/components/AdminView";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin · ReviewUs",
  description: "Správa hodnocení ze všech firemních stránek ReviewUs.",
};

export default function AdminPage() {
  return <AdminView />;
}
