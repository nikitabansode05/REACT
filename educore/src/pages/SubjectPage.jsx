import { StatsBar, SubjectFilters, SubjectGrid, SubjectModals } from "../components/Subject/index.js";
import { Header }         from "../components/Layout/index.js";
import { ToastContainer } from "../components/UI/index.js";
import { useSubjectContext } from "../context/SubjectContext.jsx";

export function SubjectPage() {
  const { toast } = useSubjectContext();

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-base)" }}>
      <Header />

      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "2rem" }}>
        <StatsBar />
        <SubjectFilters />
        <SubjectGrid />
      </main>

      <SubjectModals />
      <ToastContainer toasts={toast.toasts} onRemove={toast.remove} />
    </div>
  );
}
