import { useForm } from "react-hook-form";
import type { UserRegistrationForm } from "@/types";
import {useMutation} from "@tanstack/react-query";
import ErrorMessage from "@/components/ErrorMessage";
import {createAccount} from "@/api/AuthAPI.ts";
import {toast} from "react-toastify";
import {Link} from "react-router-dom";

export default function RegisterView() {

    const initialValues: UserRegistrationForm = {
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    }

    const { register, handleSubmit, watch, reset, formState: { errors } } = useForm<UserRegistrationForm>({ defaultValues: initialValues });

    const password = watch('password');

    const {mutate} = useMutation({
        mutationFn: createAccount,
        onError: (error) => {
            toast.error(error.message);
        },
        onSuccess: (data) => {
            toast.success(data);
            reset();
        }
    })

    const handleRegister = (formData: UserRegistrationForm) => mutate(formData);

    return (
        <>
            <h1 className="text-5xl font-black text-white">Create account</h1>
            <p className="text-2xl font-light text-white mt-5">
                Fill the form to {''}
                <span className=" text-fuchsia-500 font-bold"> create an account</span>
            </p>

            <form
                onSubmit={handleSubmit(handleRegister)}
                className="space-y-8 p-10  bg-white mt-10"
                noValidate
            >
                <div className="flex flex-col gap-5">
                    <label
                        className="font-normal text-2xl"
                        htmlFor="email"
                    >Email</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="Registration email"
                        className="w-full p-3  border-gray-300 border"
                        {...register("email", {
                            required: "Email is required",
                            pattern: {
                                value: /\S+@\S+\.\S+/,
                                message: "Invalid email",
                            },
                        })}
                    />
                    {errors.email && (
                        <ErrorMessage>{errors.email.message}</ErrorMessage>
                    )}
                </div>

                <div className="flex flex-col gap-5">
                    <label
                        className="font-normal text-2xl"
                    >Name</label>
                    <input
                        type="name"
                        placeholder="Registration name"
                        className="w-full p-3  border-gray-300 border"
                        {...register("name", {
                            required: "Resgistration name is required",
                        })}
                    />
                    {errors.name && (
                        <ErrorMessage>{errors.name.message}</ErrorMessage>
                    )}
                </div>

                <div className="flex flex-col gap-5">
                    <label
                        className="font-normal text-2xl"
                    >Password</label>

                    <input
                        type="password"
                        placeholder="Registration password"
                        className="w-full p-3  border-gray-300 border"
                        {...register("password", {
                            required: "Password is required",
                            minLength: {
                                value: 8,
                                message: 'The password must be at least 8 characters long'
                            }
                        })}
                    />
                    {errors.password && (
                        <ErrorMessage>{errors.password.message}</ErrorMessage>
                    )}
                </div>

                <div className="flex flex-col gap-5">
                    <label
                        className="font-normal text-2xl"
                    >Repeat Password</label>

                    <input
                        id="password_confirmation"
                        type="password"
                        placeholder="Repeat Password"
                        className="w-full p-3  border-gray-300 border"
                        {...register("password_confirmation", {
                            required: "Repeat password is required",
                            validate: value => value === password || "Passwords doesn't match"
                        })}
                    />

                    {errors.password_confirmation && (
                        <ErrorMessage>{errors.password_confirmation.message}</ErrorMessage>
                    )}
                </div>

                <input
                    type="submit"
                    value='Create account'
                    className="bg-fuchsia-600 hover:bg-fuchsia-700 w-full p-3  text-white font-black  text-xl cursor-pointer"
                />
            </form>

            <nav className={"mt-10 flex flex-col space-y-4"}>
                <Link
                    to={"/auth/register"}
                    className={"text-center text-gray-300 font-normal"}
                >Already have an account? Sign In</Link>
                <Link
                    to={"/auth/forgot-password"}
                    className={"text-center text-gray-300 font-normal"}
                >Forgot your password? Reset Password</Link>
            </nav>
        </>
    )
}