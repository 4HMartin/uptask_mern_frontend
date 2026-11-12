import {useLocation, useParams} from "react-router-dom";
import {useQuery} from "@tanstack/react-query";
import {getTaskById} from "@/api/TaskAPI.ts";
import EditTaskModal from "@/components/tasks/EditTaskModal.tsx";

export default function EditTaskData() {

    const params = useParams();
    const projectId = params.projectId!;

    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const taskId = queryParams.get("editTask")!;

    // useQuery - getTaskById
    const {data} = useQuery({
        queryKey: ['task', taskId],
        queryFn: () => getTaskById({ projectId, taskId }),
        enabled: !!taskId
    });

    if (data) return <EditTaskModal />
}