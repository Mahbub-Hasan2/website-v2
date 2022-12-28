import { Route, Routes } from "react-router-dom";
import BlogsPage from "./pages/BlogsPage";
import Home from "./pages/Home";
import PageNotFound from "./utils/404";


function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={ <Home /> } />
        <Route path="blog/" element={<BlogsPage />} />
        <Route path="*" element={<PageNotFound />}></Route>
      </Routes>
    </div>
  );
}

export default App;
