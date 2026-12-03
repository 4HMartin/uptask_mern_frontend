import {isAxiosError} from "axios";
import api from "@/lib/axios.ts";
import type {Note, NoteFormData, Project, Task} from "@/types";

type NoteAPI = {
    projectId: Project['_id'];
    taskId: Task['_id'];
    formData: NoteFormData;
    noteId: Note['_id'];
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

// DELETE - DELETE A NOTE
export async function deleteNote({projectId, taskId, noteId}: Pick<NoteAPI, 'projectId' | 'taskId' | 'noteId'>) {
    try {
        const url = `/projects/${projectId}/tasks/${taskId}/notes/${noteId}`;
        const { data } = await api.delete<string>(url);
        return data;
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.message, {cause: error});
        }
    }
}