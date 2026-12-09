import {Link, Navigate, Outlet} from 'react-router-dom';
import {ToastContainer} from 'react-toastify';
import Logo from "@/components/Logo.tsx";
import NavMenu from "@/components/NavMenu.tsx";
import {useAuth} from "@/hooks/useAuth.ts";
import Spinner from "@/components/Spinner.tsx";

export default function AppLayout() {

    // Retrieve the authenticated user's data
    const {data, isError, isLoading} = useAuth();
    if (isLoading) return (
        <section className={"w-screen h-screen flex justify-center items-center"}>
            <Spinner />
        </section>
    );
    if (isError) {
        return <Navigate to="/auth/login"/>
    }

    if (data) return (
        <>
            <header className={"bg-gray-800 py-5"}>
                <div className={"max-w-screen-2xl mx-auto flex flex-col lg:flex-row justify-between items-center"}>
                    <div className={"w-64"}>
                        <Link to={"/"}>
                            <Logo/>
                        </Link>
                    </div>

                    <NavMenu name={data.name} />
                </div>
            </header>

            <section className={"max-w-screen-2xl min-h-[70vh] mx-auto mt-10 p-5"}>
                <Outlet/>
            </section>

            <footer className={"py-5"}>
                <p className={"text-center"}>
                    MERN · UpTask practice project by Heber Martin Rodriguez [
                    <a href={"https://4hmartin.com/"} target={"_blank"} className={"text-fuchsia-900"}>4hmartin.com</a>
                    ] · {new Date().getFullYear()}
                </p>
            </footer>

            <ToastContainer
                pauseOnHover={false}
                pauseOnFocusLoss={false}
            />
        </>
    )
}