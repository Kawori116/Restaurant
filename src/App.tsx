import { Routes, Route } from "react-router-dom";
import JapaneseDessertPage from "./pages/JapaneseDessertPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<JapaneseDessertPage />} />
    </Routes>
  );
}

export default App;
