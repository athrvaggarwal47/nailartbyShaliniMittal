import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { requireAdmin } from "@/lib/auth";
import { isCloudinaryConfigured } from "@/lib/cloudinary";
import { getDashboardData } from "@/lib/store";
import { isDbConfigured } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  await requireAdmin();
  const data = await getDashboardData();

  return (
    <div className="px-3 pb-8 pt-6 md:px-6">
      <section className="mx-auto w-full max-w-6xl space-y-8">
        <div className="glass-panel-strong rounded-[36px] border p-8">
          <p className="text-sm tracking-[0.35em] text-[var(--muted)] uppercase">Admin dashboard</p>
          <h1 className="headline mt-4 text-4xl md:text-5xl">
            Manage products, incoming orders, and fresh arrivals.
          </h1>
        </div>
        <AdminDashboard
          data={data}
          dbConfigured={isDbConfigured()}
          cloudinaryConfigured={isCloudinaryConfigured()}
        />
      </section>
    </div>
  );
}
