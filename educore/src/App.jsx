import { SubjectProvider } from "./context/SubjectContext.jsx";
import { SubjectPage }     from "./pages/SubjectPage.jsx";

export default function App() {
  return (
    <SubjectProvider>
      <SubjectPage />
    </SubjectProvider>
  );
}
