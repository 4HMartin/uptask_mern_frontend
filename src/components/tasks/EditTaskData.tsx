import {Navigate, useLocation, useParams} from "react-router-dom";
import {useQuery} from "@tanstack/react-query";
import {getTaskById} from "@/api/TaskAPI.ts";
import EditTaskModal from "@/components/tasks/EditTaskModal.tsx";

export default function EditTaskData() {

    // Obtain projectId
    const params = useParams();
    const projectId = params.projectId!;

    // Obtain taskId
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const taskId = queryParams.get("editTask")!;

    // useQuery - getTaskById
    const {data, isError} = useQuery({
        queryKey: ['task', taskId],
        queryFn: () => getTaskById({ projectId, taskId }),
        enabled: !!taskId
    });

    if (isError) { <Navigate to={'/404'}/> }
    if (data) return <EditTaskModal data={data} taskId={taskId} />
}