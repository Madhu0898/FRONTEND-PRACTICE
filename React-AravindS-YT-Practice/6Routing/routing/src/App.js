// import logo from "./logo.svg";
// import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Discuss from "./pages/Discuss";
import ContestLayout from "./pages/ContestLayout";
import NavrBar from "./pages/NavrBar";

function App() {
  return (
    <>
      <BrowserRouter>
        <NavrBar />
        <Routes>
          <Route index Component={Home} />

          <Route path="/profile" element={<h1>Profile Page</h1>} />
          <Route path="discuss" Component={Discuss}>
            <Route
              path="interview-experience"
              element={<p>interview experience</p>}
            />
            <Route
              path="interview-questions"
              element={<p>interview questions</p>}
            />
            <Route path="*" element={<div>Discuss page not found</div>} />
          </Route>

          <Route
            path="/contest/:contestID/:userID?"
            Component={ContestLayout}
          ></Route>

          <Route path="*" element={<h1> Page Not Found</h1>} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
