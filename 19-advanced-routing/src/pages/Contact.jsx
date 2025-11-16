import React from "react";
import { Link, NavLink, Outlet, Route, Routes } from "react-router-dom";

const Contact = () => {
  return (
    <div>
      <div className="flex w-full justify-center py-5 gap-5">
        <NavLink
          className="font-semibold text-2xl underline"
          to="call"
          style={({ isActive, isPending }) => ({
            color: isActive ? "green" : isPending ? "yellow" : "red",
          })}
        >
          Call Us
        </NavLink>
        <NavLink className="font-semibold text-2xl underline" to="chat"
        style={({ isActive, isPending }) => ({
            color: isActive ? "green" : isPending ? "yellow" : "red",
          })}
        >
          Chat with us
        </NavLink>
      </div>
      {/* <h1 id='page'>Contact Page</h1> */}
      <Outlet />
    </div>
  );
};

export default Contact;
