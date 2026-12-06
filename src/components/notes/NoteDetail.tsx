import type {Note} from "@/types";
import {formatDate} from "@/utils/utils.ts";
import {useAuth} from "@/hooks/useAuth.ts";
import {useMemo} from "react";
import Spinner from "@/components/Spinner.tsx";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {deleteNote} from "@/api/NoteAPI.ts";
import {toast} from "react-toastify";
import {useLocation, useParams} from "react-router-dom";

type NoteDetailProps = {
    note: Note
}

export default function NoteDetail({ note }: NoteDetailProps) {

    const {data, isLoading} = useAuth();
    const canDeleteNote = useMemo(() => data?._id === note.createdBy._id, [data]);

    const params = useParams();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);

    const projectId = params.projectId!;
    const taskId = queryParams.get('viewTask')!;

    const queryClient = useQueryClient();
    const mutation = useMutation({
        mutationFn: deleteNote,
        onError: (error) => toast.error(error.message),
        onSuccess: (data) => {
            toast.success(data);
            // Invalidate query
            queryClient.invalidateQueries({queryKey: ['task', taskId]});
        }
    })

    if (isLoading) return <div className={"w-full flex justify-center"}><Spinner /></div>;

    return (
        <div key={note._id} className={"p-3 flex justify-between items-center"}>
            <div>
                <p>
                    {note.content} - by: <span className={"font-bold"}>{note.createdBy.name}</span>
                </p>
                <p className={"text-xs text-slate-500"}>
                    {formatDate(note.createdAt)}
                </p>
            </div>

            {canDeleteNote && (
                <button
                    type="button"
                    className={"bg-red-400 hover:bg-red-500 p-2 text-xs text-white font-bold cursor-pointer transition-colors"}
                    onClick={() => mutation.mutate({projectId, taskId, noteId: note._id})}
                >
                    Delete
                </button>
            )}
        </div>
    )
}