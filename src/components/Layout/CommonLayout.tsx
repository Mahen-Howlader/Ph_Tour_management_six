import type { ReactNode } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";

interface IProps {
    children: ReactNode
}
function CommonLayout({ children }: IProps) {
    return (
        <div className="min-h-screen flex flex-col ">
            <Navbar></Navbar>
            <div className="grow-1 container mx-auto  px-4 ">
                {children}
            </div>
            <Footer></Footer>
        </div>
    );
}

export default CommonLayout;