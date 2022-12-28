import { Route, Routes } from "react-router-dom";
import BlogsPage from "./pages/BlogsPage";
import ContactPage from "./pages/ContactPage";
import Home from "./pages/Home";
import PageNotFound from "./utils/404";


function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={ <Home /> } />
        <Route path="blog" element={<BlogsPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<PageNotFound />}></Route>
      </Routes>
    </div>
  );
}

export default App;
