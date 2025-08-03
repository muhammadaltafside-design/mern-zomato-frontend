import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Link } from "react-router-dom";
import Header from "./components/Header";
import Wallpaper from "./components/Wallpaper";
import QuickSearches from "./components/QuickSearches";
import FilterPage from "./components/FilterPage";
import DetailsPage from "./components/DetailsPage";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Wallpaper />
              <QuickSearches />
              {/* Example buttons */}
              <Link to="/filter">
                <button>Go to Filter Page</button>
              </Link>
              <Link to="/details/101">
                <button>Go to Details Page</button>
              </Link>
            </>
          }
        />
        <Route path="/filter" element={<FilterPage />} />
        <Route path="/details/:id" element={<DetailsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
