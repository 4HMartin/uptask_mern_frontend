import {useMutation, useQueryClient} from "@tanstack/react-query";
import type {TeamMember} from "@/types";
import {addUserToProject} from "@/api/TeamAPI.ts";
import {toast} from "react-toastify";
import {useParams} from "react-router-dom";

type SearchResultProps = {
    user: TeamMember
    reset: () => void;
}

export default function SearchResult({ user, reset }: SearchResultProps) {

    const queryClient = useQueryClient();
    const params = useParams();
    const projectId = params.projectId!;

    const mutation = useMutation({
        mutationFn: addUserToProject,
        onError: (error) => {
            toast.error(error.message);
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({queryKey: ['projectTeam', projectId]});
            toast.success(data);
            reset();
        }
    })

    const handleAddUserToProject = () => {
        const data = {
            projectId,
            id: user._id
        }
        mutation.mutate(data);
    }

    return (
        <>
            <p className={"text-center font-bold"}>Result:</p>
            <div className={"w-full flex justify-between items-center border-b border-gray-200"}>
                <p>{user.name}</p>
                <button
                    className={"text-purple-600 hover:bg-purple-100 px-10 py-3 font-bold cursor-pointer"}
                    onClick={handleAddUserToProject}
                >
                    Add to project
                </button>
            </div>
        </>
    )
}