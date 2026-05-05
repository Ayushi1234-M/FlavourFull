// import './App.css'


import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Error from "./pages/Error";
import "../src/styling/headerStyles.css"

function App() {
  return (
    <>

    <Routes>
      <Route path="/" element={<Home></Home>}></Route>
      <Route path="*" element={<Error></Error>}></Route>
    </Routes>
   
    </>
  );
}

export default App;
