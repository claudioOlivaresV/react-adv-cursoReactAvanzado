import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
  Navigate,
  BrowserRouter,
} from "react-router-dom";
import logo from "../logo.svg";
import LazyPage1 from "../01-lazyload/pages/LazyPage1";
import LazyPage2 from "../01-lazyload/pages/LazyPage2";
import LazyPage3 from "../01-lazyload/pages/LazyPage3";
import { route } from "./Route";
import { Suspense } from "react";

export const Navigation = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<div>Loading...</div>}></Suspense>
      <div className="main-layout">
        <nav>
          <img src={logo} alt="React Logo" />
          <ul>
            {route.map((route) => {
              return (
                <li key={route.name}>
                  <NavLink
                    to={route.to}
                    className={({ isActive }) => (isActive ? "nav-active" : "")}
                  >
                    {route.name}
                  </NavLink>
                </li>
              );
            })}
            {/* <li>
              <NavLink
                to="/lazy1"
                className={({ isActive }) => (isActive ? "nav-active" : "")}
              >
                Lazy 1
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/lazy2"
                className={({ isActive }) => (isActive ? "nav-active" : "")}
              >
                Lazy 2
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/lazy3"
                className={({ isActive }) => (isActive ? "nav-active" : "")}
              >
                Lazy 3
              </NavLink>
            </li> */}
          </ul>
        </nav>

        <Routes>
          {route.map(({ name, path, Component }) => (
            <Route key={name} path={path} element={<Component />} />
          ))}
          <Route path="/*" element={<Navigate to={route[0].to} replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};
