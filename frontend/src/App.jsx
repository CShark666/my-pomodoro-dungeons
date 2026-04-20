import { Routes, Route } from "react-router";
import { PomoQuestPage } from "./pages/PomoQuestPage";

function App() {
  return (
    <Routes>
      <Route index element={<PomoQuestPage />} />
    </Routes>
  );
}

export default App;
