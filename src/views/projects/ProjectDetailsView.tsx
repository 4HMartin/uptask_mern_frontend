import {Link, Navigate, useNavigate, useParams} from "react-router-dom";
import {useQuery} from "@tanstack/react-query";
import {getProjectById} from "@/api/ProjectAPI.ts";
import AddTaskModal from "../../components/tasks/AddTaskModal.tsx";
import TaskList from "../../components/tasks/TaskList.tsx";
import EditTaskData from "@/components/tasks/EditTaskData.tsx";
import TaskModalDetails from "@/components/tasks/TaskModalDetails.tsx";
import {isManager} from "@/utils/policies.ts";
import {useAuth} from "@/hooks/useAuth.ts";
import Spinner from "@/components/Spinner.tsx";
import {useMemo} from "react";

export default function ProjectDetailsVeiw() {

    const { data: userData, isLoading: authLoading } = useAuth();
    const navigate = useNavigate();

    const params = useParams();
    const projectId = params.projectId!;

    // Retrieve project data
    const { data, isLoading, isError } = useQuery({
        queryKey: ['project', projectId],
        queryFn: () => getProjectById(projectId),
        retry: false
    })

    // Check if authenticated user can edit the project
    const canEdit = useMemo(() => userData?._id.toString() === data?.manager.toString(), [userData, data]);

    if (isLoading && authLoading) return <div className={"w-full flex justify-center"}><Spinner /></div>;
    if (isError) return <Navigate to={'/404'} />
    if (data && userData) return (
        <>
            <Link to={'/'} className={"text-slate-700 hover:text-purple-500 transition-colors"}>
                {'< '}Back to projects list
            </Link>
            <h1 className={"text-5xl font-black mt-2"}>{data.projectName}</h1>
            <p className={"text-2xl font-light text-gray-500 mt-5"}>{data.description}</p>

            {isManager(data.manager, userData._id) && (
                <nav className={"my-5 flex gap-3"}>
                    <button
                        type="button"
                        className={"bg-purple-400 hover:bg-purple-500 px-10 py-3 text-white text-xl font-bold cursor-pointer transition-colors"}
                        onClick={() => navigate('?newTask=true')}
                    >
                        Add Task
                    </button>

                    <Link to={'team'} className={"bg-purple-400 hover:bg-purple-500 px-10 py-3 text-white text-xl font-bold cursor-pointer transition-colors"}>
                        Contributors
                    </Link>
                </nav>
            )}
            <TaskList tasks={data.tasks} canEdit={canEdit} />
            <AddTaskModal />
            <EditTaskData />
            <TaskModalDetails />
        </>
    )
}