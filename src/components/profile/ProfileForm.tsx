import { useForm } from "react-hook-form"
import ErrorMessage from "../ErrorMessage"
import type {User, UserProfileForm} from "@/types";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {updateProfile} from "@/api/ProfileAPI.ts";
import {toast} from "react-toastify";
import loading = toast.loading;

type ProfileFormProps = {
    data: User
}

export default function ProfileForm({ data }: ProfileFormProps) {
    const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: data })

    const queryClient = useQueryClient();
    const mutation = useMutation({
        mutationFn: updateProfile,
        onError: error => toast.error(error.message),
        onSuccess: (data) => {
            toast.success(data);
            queryClient.invalidateQueries({ queryKey: ['user']});
        }
    })

    const handleEditProfile = (formData: UserProfileForm) => {
        if (data.email === 'uptask@4hmartin.com') {
            toast.error('Action disabled for Guest User!');
        } else {
            mutation.mutate(formData);
        }
    }

    return (
        <>
            <div className="mx-auto max-w-3xl g">
                <h1 className="text-5xl font-black ">My Profile</h1>
                <p className="text-2xl font-light text-gray-500 mt-5">You can update your information here</p>

                <form
                    onSubmit={handleSubmit(handleEditProfile)}
                    className=" mt-14 space-y-5  bg-white shadow-lg p-10 rounded-l"
                    noValidate
                >
                    <div className="mb-5 space-y-3">
                        <label
                            className="text-sm uppercase font-bold"
                            htmlFor="name"
                        >Name
                        </label>
                        <input
                            id="name"
                            type="text"
                            placeholder="Your Name"
                            className="w-full p-3  border border-gray-200"
                            {...register("name", {
                                required: "Username is required",
                            })}
                        />
                        {errors.name && (
                            <ErrorMessage>{errors.name.message}</ErrorMessage>
                        )}
                    </div>

                    <div className="mb-5 space-y-3">
                        <label
                            className="text-sm uppercase font-bold"
                            htmlFor="password"
                        >E-mail
                        </label>
                        <input
                            id="text"
                            type="email"
                            placeholder="Your Email"
                            className="w-full p-3  border border-gray-200"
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
                    <input
                        type="submit"
                        value='Save Changes'
                        disabled={data.email === 'uptask@4hmartin.com'}
                        className="bg-fuchsia-600 w-full p-3 text-white uppercase font-bold hover:bg-fuchsia-700 cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    />
                    {data.email === 'uptask@4hmartin.com' && (
                        <p  className={"text-red-500"}>Action disabled for Guest User.</p>
                    )}
                </form>
            </div>
        </>
    )
}