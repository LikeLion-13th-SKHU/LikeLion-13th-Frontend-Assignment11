// App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./components/HomePage";
import DetailPage from "./components/DetailPage";

function App() {
  return (
    <div className="min-h-screen font-sans bg-gray-50 text-gray-900">
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/pokemon/:name" element={<DetailPage />} />
      </Routes>
    </BrowserRouter>
    </div>
  );
}

export default App;
