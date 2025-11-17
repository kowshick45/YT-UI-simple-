import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Search from "./Pages/Search";
import Watch from "./Pages/Watch";
import MainLayout from "./Layout/MainLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout><Home /></MainLayout>} />
        <Route path="/search/:query" element={<MainLayout><Search /></MainLayout>} />
        <Route path="/watch/:id" element={<MainLayout><Watch /></MainLayout>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
