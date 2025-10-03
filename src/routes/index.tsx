import App from "@/App";
import About from "@/Pages/About";
import Login from "@/Pages/Login";
import Register from "@/Pages/Register";
import Verify from "@/Pages/Verify";
import { createBrowserRouter } from "react-router";

export const router = createBrowserRouter([
    {
        Component: App,
        path: "/",
        children: [
            {
                path: "about",
                Component: About
            }
        ]
    },
    {
        Component : Login,
        path : "/login"
    },
    {
        Component : Register,
        path : "/register"
    },
    {
        Component : Verify,
        path : "/verify"
    }
]);