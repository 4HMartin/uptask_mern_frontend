import {useForm} from "react-hook-form";
import type {NoteFormData} from "@/types";
import ErrorMessage from "@/components/ErrorMessage.tsx";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {createNote} from "@/api/NoteAPI.ts";
import {toast} from "react-toastify";
import {useLocation, useParams} from "react-router-dom";

export default function AddNoteForm() {

    const params = useParams();
    const projectId = params.projectId!;

    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const taskId = searchParams.get("viewTask")!;

    const queryClient = useQueryClient();
    const mutation = useMutation({
        mutationFn: createNote,
        onError: (error) => {
            toast.error(error.message);
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({queryKey: ['task', taskId]});
            toast.success(data);
            reset();
        }
    })

    const initialValues: NoteFormData = {
        content: "",
    }

    const {register, handleSubmit, reset, formState: {errors}} = useForm({defaultValues: initialValues});

    const handleAddNote = (formData: NoteFormData) => {
        mutation.mutate({projectId, taskId, formData});
    }

    return (
        <form
            onSubmit={handleSubmit(handleAddNote)}
            className={"space-y-3"}
            noValidate={true}
        >
            <div className={"flex flex-col gap-2"}>
                <label htmlFor="content" className={"font-bold"}>Create Note</label>
                <input
                    type="text"
                    id="content"
                    placeholder="Add Note"
                    className={"w-full p-3 border border-gray-300"}
                    {...register("content", { required: "Note content is required" })}
                />
                {errors.content && (<ErrorMessage>{errors.content.message}</ErrorMessage>)}
            </div>

            <input
                type={"submit"}
                name="submit"
                value="Add Note"
                className={"bg-fuchsia-400 hover:bg-fuchsia-700 w-full p-2 text-white font-black cursor-pointer"}
            />
        </form>
    )
}