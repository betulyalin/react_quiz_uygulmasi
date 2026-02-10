import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Quiz from "./pages/quiz/Quiz";
import Introduce from "./pages/introduce/introduce";

function App() {
  return (
    <div className="">
      <Router>
        <Routes>
          <Route path="/" element={<Introduce />} />
          <Route path="/quiz/difficultly/:amount" element={<Quiz />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
