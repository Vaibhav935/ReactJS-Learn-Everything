import React from "react";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import CallUs from "./pages/CallUs";
import Chat from "./pages/Chat";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import UseNavigation from "./components/UseNavigation";

const App = () => {
  return (
    <div className="bg-gray-950 min-h-screen w-full text-white">
      <NavBar />
      <UseNavigation/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        {/* This is called Nested Routing */}
        <Route path="/contact" element={<Contact />}>
          <Route path="call" element={<CallUs />} />
          <Route path="chat" element={<Chat />} />
        </Route>
        <Route path="/courses" element={<Courses/>}/>
        <Route path="/courses/:id" element={<CourseDetails/>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
