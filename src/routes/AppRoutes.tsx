import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home/Home";
import About from "../components/About/AboutHero"
import PracticeAreas from "../pages/PracticeAreas/PracticeAreas";
import Contact from "../pages/Contact/Contact";

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        errorElement: <h1>Page Not Found</h1>,
        children: [
            {
                // path: "/",
                index: true,
                element: <Home />,
            },
            {
                path: "about",
                element: <About />
            },
            {
                path: "practice-area",
                element: <PracticeAreas />
            },
            // {
            //     path: "attorneys",
            //     element: <Attorneys  />
            // },
            {
                path: "contact",
                element: <Contact />
            },
        ],
    },
]);

export default router;