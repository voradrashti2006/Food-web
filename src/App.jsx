
import "./App.css";
import First from "./First.jsx";
import Listexample from "./Listexample.jsx";
import StateExample from "./StateExample";
import Button from "react-bootstrap/Button";
import Carousel from "react-bootstrap/Carousel";

import { IconName } from "react-icons/fa";
import { FaBars } from "react-icons/fa";
import { FaRegWindowClose } from "react-icons/fa";

import Header from "./Header.jsx";
import Home from "./Home.jsx";
import About from "./About.jsx";
import Menu from "./Menu.jsx";
import Gallery from "./Gallery.jsx";
import Contact from "./Contact.jsx";
import Fotter from "./Fotter.jsx";
import Resipi from './Resipi.jsx';

import React from "react";
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Link
} from "react-router-dom";


function App() {
  return (
    <>
     <Router>
      <Header></Header>

        <Switch>
           {/* <Route path="/Header"><Header /></Route> */}
          <Route exact path="/"><Resipi /></Route> 
          <Route path="/About"><About /></Route>
          <Route path="/Menu"><Menu /></Route>
          <Route path="/Home"><Home /></Route> 
          <Route path="/Gallery"><Gallery /></Route>
          <Route path="/Contact"><Contact /></Route> 
         <Route path="/Fotter"><Fotter /></Route> 
         </Switch> 
          <Fotter></Fotter>
      </Router> 

    </>
  );
}

export default App;

