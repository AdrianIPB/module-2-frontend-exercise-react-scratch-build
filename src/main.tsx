import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { createBrowserRouter, RouterProvider } from "react-router";

/* --- PAGE IMPORTS --- */
import ProfileIndex from "./components/profile/ProfileIndex.tsx";
import ProfileRegister from "./components/register/ProfileRegister.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/register",
    element: <ProfileRegister />,
  },
  {
    path: "/profile",
    element: <ProfileIndex />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
