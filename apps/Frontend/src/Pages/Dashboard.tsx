import { Footer, Logo, Navbar } from "@/components/Landing";
import CreateOrganizationButton from "@/components/Dashboard/CreateOrganizationButton";
import SelectOrganization from "@/components/Dashboard/SelectOrganization";
import { useNavigate, useParams } from "react-router";
import { useOrganizationStore } from "@/Store/OrganizationStore";
import { useOrg } from "@/hooks/org";
import { useEffect } from "react";
import SettingButton from "@/components/Dashboard/SettingButton";
import CreateBoard from "@/components/Dashboard/CreateBoard";
import ShowBoard from "@/components/Dashboard/ShowBoard";
import LogoutButton from "@/components/LogoutButton";

const AmbientBackground = () => (
  <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[550px] bg-gradient-to-b from-primary/10 via-primary/4 to-transparent blur-3xl opacity-75" />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[800px] bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(0,0,0,0.03),transparent_70%)] dark:bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(255,255,255,0.04),transparent_70%)] blur-3xl opacity-60" />
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-t from-primary/8 via-muted/30 to-transparent blur-3xl opacity-70" />
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#8881_1px,transparent_1px),linear-gradient(to_bottom,#8881_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_40%,#000_65%,transparent_100%)] opacity-20" />
  </div>
);

const Dashboard = () => {
  const { orgId } = useParams();
  const { organization } = useOrganizationStore();
  const navigate = useNavigate();

  useOrg();

  useEffect(() => {
    if (organization.length > 0 && !orgId) {
      navigate(`/organization/${organization[0].id}/dashboard`);
    }
  }, [orgId]);

  if (organization.length === 0) {
    return (
      <div className="relative min-h-screen flex flex-col bg-gradient-to-b from-background via-muted/25 to-muted/60 text-foreground antialiased selection:bg-primary/20 selection:text-foreground overflow-x-hidden">
        <AmbientBackground />

        <Navbar />

        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="relative overflow-hidden rounded-3xl border border-border/70 bg-gradient-to-b from-card to-muted/40 p-8 sm:p-12 text-center shadow-xl max-w-lg w-full">
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 flex flex-col items-center gap-4">
              <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
                Welcome to
              </h1>
              <Logo size="lg" />
              <p className="text-sm sm:text-base text-muted-foreground">
                You don't belong to any organization yet.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3 w-full justify-center">
                <CreateOrganizationButton />
                <LogoutButton />
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen flex flex-col bg-gradient-to-b from-background via-muted/25 to-muted/60 text-foreground antialiased selection:bg-primary/20 selection:text-foreground overflow-x-hidden">
      <AmbientBackground />

      <Navbar />

      <main className="flex-1 py-6 sm:py-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="rounded-3xl border border-border/70 bg-card/60 backdrop-blur-sm p-4 sm:p-6 shadow-xl flex flex-col gap-5">
            {/* Top Bar: Organization selector & Create Organization */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pb-4 border-b border-border/50">
              <SelectOrganization />
              <CreateOrganizationButton />
            </div>

            {/* Main Content: Left Sidebar & Right Boards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-5 min-h-[460px]">
              {/* Left Sidebar */}
              <aside className="rounded-2xl border border-border/70 bg-card/85 p-4 flex flex-col justify-between gap-6 shadow-sm">
                <div>
                  <CreateBoard />
                </div>
                <div>
                  <SettingButton />
                </div>
                <div>
                  <LogoutButton />
                </div>
              </aside>

              {/* Boards Area */}
              <section className="rounded-2xl border border-border/70 bg-card/85 p-4 sm:p-6 shadow-sm">
                <ShowBoard />
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
