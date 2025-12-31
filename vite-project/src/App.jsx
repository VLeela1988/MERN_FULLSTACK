import ClassComp from "./components/classComponents/classComponent";
import FunctionalComponentEg from "./components/functionalComponents/FunctionalComponentEg";
import FunctionalComponentown from "./components/functionalComponents/FunctionalComponentown";
import Props from "./components/functionalComponents/Props";
import Navbar from "./components/functionalComponents/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Hooks/Home";
import Login from "./components/functionalComponents/Login";
import Register from "./components/functionalComponents/Register";
import Effect from "./components/Hooks/Effect";
import StateEg from "./components/Hooks/State";
import Ref from "./components/Hooks/Ref";
import EffectwithAPI from "./components/Hooks/EffectwithAPI";



function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar></Navbar>
        <Routes>
          <Route path="/" element={<Home></Home>}></Route>
          <Route path="/class-comp" element={<ClassComp />}></Route>
          <Route path="/use-state" element={<StateEg />}></Route>
          {/* <Route path="/fun-com" element={<FunctionalComponentEg />}></Route> */}
          <Route path="/Fun-compown" element={<FunctionalComponentown />}></Route>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/register" element={<Register />}></Route>
          <Route path="/use-effect" element={<Effect />}></Route>
          <Route path="/use-effect-api" element={<EffectwithAPI />}></Route>
          <Route path="/use-ref" element={<Ref />}></Route>
      
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
