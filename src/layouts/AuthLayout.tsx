import {Outlet} from "react-router-dom";
import Logo from "@/components/Logo.tsx";
import {ToastContainer} from "react-toastify";

export default function AuthLayout() {
    return (
        <>
            <div className="bg-gray-800 min-h-screen">
                <div className="pb-8 lg:pb-16 mx-auto w-[450px]">
                    <Logo />
                    <div>
                        <Outlet />
                    </div>
                </div>
            </div>
            <ToastContainer
                pauseOnHover={false}
                pauseOnFocusLoss={false}
            />
        </>
    )
}