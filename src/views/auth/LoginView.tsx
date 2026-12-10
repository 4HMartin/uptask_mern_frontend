import { useForm } from "react-hook-form";
import type { UserLoginForm } from "@/types";
import {useMutation} from "@tanstack/react-query";
import ErrorMessage from "@/components/ErrorMessage";
import {Link} from "react-router-dom";
import {authenticateUser} from "@/api/AuthAPI.ts";
import {toast} from "react-toastify";

export default function LoginView() {

    // const navigate = useNavigate();

    const { mutate } = useMutation({
        mutationFn: authenticateUser,
        onError: (error) => {
            toast.error(error.message);
        },
        onSuccess: () => {
            location.pathname = "/";
        }
    })


    const initialValues: UserLoginForm = {
        email: 'uptask@4hmartin.com',
        password: 'Guest_user!',
    }
    const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: initialValues })

    const handleLogin = (formData: UserLoginForm) => mutate(formData)

    return (
        <>
            <h1 className="text-5xl font-black text-white">Sign In</h1>
            <p className="text-2xl font-light text-white mt-5">
                Sign In and start {''}
                <span className=" text-fuchsia-500 font-bold"> planning your projects</span>
            </p>
            <form
                onSubmit={handleSubmit(handleLogin)}
                className="space-y-4 p-10 mt-10 bg-white"
                noValidate
            >
                <div className={"flex flex-col gap-1"}>
                    <p className={"font-bold text-fuchsia-500"}>Guest user credentials</p>
                    <p><span className={"font-bold text-slate-600"}>Email: </span>uptask@4hmartin.com</p>
                    <p><span className={"font-bold text-slate-600"}>Password: </span>Guest_user!</p>
                </div>
                <div className="flex flex-col gap-1">
                    <label
                        className="font-normal text-2xl"
                    >Email</label>

                    <input
                        id="email"
                        type="email"
                        placeholder="Registration email address"
                        className="w-full p-3  border-gray-300 border"
                        {...register("email", {
                            required: "Email is required",
                            pattern: {
                                value: /\S+@\S+\.\S+/,
                                message: "Invalid email address",
                            },
                        })}
                    />
                    {errors.email && (
                        <ErrorMessage>{errors.email.message}</ErrorMessage>
                    )}
                </div>

                <div className="flex flex-col gap-1">
                    <label
                        className="font-normal text-2xl"
                    >Password</label>

                    <input
                        type="password"
                        placeholder="Registration password value"
                        className="w-full p-3  border-gray-300 border"
                        {...register("password", {
                            required: "Password is required",
                        })}
                    />
                    {errors.password && (
                        <ErrorMessage>{errors.password.message}</ErrorMessage>
                    )}
                </div>

                <input
                    type="submit"
                    value='Sign in'
                    className="bg-fuchsia-600 hover:bg-fuchsia-700 w-full p-3  text-white font-black  text-xl cursor-pointer"
                />
            </form>

            <nav className={"mt-10 flex flex-col space-y-4"}>
                <Link
                    to={"/auth/register"}
                    className={"text-center text-gray-300 font-normal"}
                >Don't have an account? Create one</Link>
                <Link
                    to={"/auth/forgot-password"}
                    className={"text-center text-gray-300 font-normal"}
                >Forgot your password? Reset Password</Link>
            </nav>
        </>
    )
}