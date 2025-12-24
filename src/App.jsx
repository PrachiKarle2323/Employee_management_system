import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import App1 from "./App1";
import EditEmp from "./EditEmp";


function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<App1/>}/>
          <Route path="/edit_emp/:id" element={<EditEmp/>}/>
        </Routes>
      </Router>
    </>
  );
}

export default App;
