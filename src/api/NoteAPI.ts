import {isAxiosError} from "axios";
import api from "@/lib/axios.ts";
import type {NoteFormData, Project, Task} from "@/types";

type NoteAPI = {
    projectId: Project['_id'];
    taskId: Task['_id'];
    formData: NoteFormData;
}

// POST - CREATE NOTE
export async function createNote({projectId, taskId, formData}: Pick<NoteAPI, 'projectId' | 'taskId' | 'formData'>) {
    try {
        const url = `/projects/${projectId}/tasks/${taskId}/notes`;
        const { data } = await api.post<string>(url, formData);
        return data;
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.message, {cause: error});
        }
    }
}