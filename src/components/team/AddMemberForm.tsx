import {useForm} from "react-hook-form";
import {useParams} from "react-router-dom";
import {useMutation} from "@tanstack/react-query";
import ErrorMessage from "../ErrorMessage";
import type {TeamMemberForm} from "@/types";
import {findUserByEmail} from "@/api/TeamAPI.ts";
import {toast} from "react-toastify";
import Spinner from "@/components/Spinner.tsx";
import SearchResult from "@/components/team/SearchResult.tsx";

export default function AddMemberForm() {
    const initialValues: TeamMemberForm = {
        email: ''
    }
    const params = useParams()
    const projectId = params.projectId!

    const {register, handleSubmit, reset, formState: {errors}} = useForm({defaultValues: initialValues})

    const mutation = useMutation({
        mutationFn: findUserByEmail,
        onError: (error) => {
            toast.error(error.message)
        },
    })

    const handleSearchUser = async (formData: TeamMemberForm) => {
        mutation.mutate({projectId, formData});
    }

    const resetData = () => {
        reset();
        mutation.reset();
    }

    return (
        <>
            <form
                className="mt-10 space-y-5"
                onSubmit={handleSubmit(handleSearchUser)}
                noValidate
            >

                <div className="flex flex-col gap-3">
                    <label
                        className="font-normal text-2xl"
                        htmlFor="name"
                    >User email</label>
                    <input
                        id="name"
                        type="text"
                        placeholder="E-mail del usuario a Agregar"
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

                <input
                    type="submit"
                    className=" bg-fuchsia-600 hover:bg-fuchsia-700 w-full p-3 text-white font-black text-xl cursor-pointer"
                    value='Search User'
                />
            </form>

            <div className="w-full flex flex-col items-center justify-center mt-8">
                {mutation.isPending && <Spinner/>}
                {mutation.error && <p className={"text-center"}>{mutation.error.message}</p>}
                {mutation.data && <SearchResult user={mutation.data} reset={resetData} />}
            </div>
        </>
    )
}