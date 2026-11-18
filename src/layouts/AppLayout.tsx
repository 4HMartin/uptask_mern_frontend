import {Link, Navigate, Outlet} from 'react-router-dom';
import {ToastContainer} from 'react-toastify';
import Logo from "@/components/Logo.tsx";
import NavMenu from "@/components/NavMenu.tsx";
import {useAuth} from "@/hooks/useAuth.ts";

export default function AppLayout() {

    const {data, isError, isLoading} = useAuth();
    if (isLoading) {
        return (
            <section className={"w-screen h-screen flex justify-center items-center"}>
                <div className={"animate-spin"}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5}
                         stroke="currentColor" className="size-8">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5.636 5.636a9 9 0 1 0 12.728 0M12 3v9"/>
                    </svg>
                </div>
            </section>
        )
    }
    if (isError) {
        return <Navigate to="/auth/login"/>
    }

    return (
        <>
            <header className={"bg-gray-800 py-5"}>
                <div className={"max-w-screen-2xl mx-auto flex flex-col lg:flex-row justify-between items-center"}>
                    <div className={"w-64"}>
                        <Link to={"/"}>
                            <Logo/>
                        </Link>
                    </div>

                    <NavMenu/>
                </div>
            </header>

            <section className={"max-w-screen-2xl mx-auto mt-10 p-5"}>
                <Outlet/>
            </section>

            <footer className={"py-5"}>
                <p className={"text-center"}>
                    UpTask practice project by Heber Martin Rodriguez [
                    <a href={"https://4hmartin.com/"} target={"_blank"} className={"text-fuchsia-900"}>4hmartin.com</a>
                    ] - {new Date().getFullYear()}
                </p>
            </footer>

            <ToastContainer
                pauseOnHover={false}
                pauseOnFocusLoss={false}
            />
        </>
    )
}