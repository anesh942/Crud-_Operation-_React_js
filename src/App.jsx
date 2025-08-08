import { BrowserRouter, Routes, Route } from "react-router-dom";
import Create from "./students/Create";
import Index from "./students/Index";
import Edit from "./students/Edit";
import Delete from "./students/Delete";
import Detail from "./students/Detail";


export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/create" element={<Create />} />
          <Route path="/" element={<Index />} />
          <Route path="/edit/:id" element={<Edit/>} />
          <Route path="/detail/:id" element={<Detail />} />
          <Route path="/delete/:id" element={<Delete />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
