import {useForm} from "react-hook-form";
import type {NoteFormData} from "@/types";
import ErrorMessage from "@/components/ErrorMessage.tsx";

export default function AddNoteForm() {

    const initialValues: NoteFormData = {
        content: "",
    }

    const {register, handleSubmit, formState: {errors}} = useForm({defaultValues: initialValues});

    const handleAddNote = (formData: NoteFormData) => {
        console.log(formData);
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
                    {...register("content")}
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