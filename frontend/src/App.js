import "./App.css";
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";

// Artist pages are downloaded only when someone opens one
const ArtistPage = lazy(() => import("./pages/ArtistPage"));

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/escola" element={<LandingPage isSchoolRoute={true} />} />
          <Route
            path="/artistas/:slug"
            element={
              <Suspense fallback={<div className="min-h-screen bg-black" />}>
                <ArtistPage />
              </Suspense>
            }
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
