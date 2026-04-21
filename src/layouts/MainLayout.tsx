import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import FloatingActions from "../components/FloatingActions/FloatingActions";

const MainLayout = () => {
    return (
        <>
            <Navbar />
            <Outlet />
            <Footer />
            <FloatingActions />
        </>
    );
};

export default MainLayout;