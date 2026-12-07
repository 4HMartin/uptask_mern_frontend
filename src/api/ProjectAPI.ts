import api from "@/lib/axios";
import {dashboardProjectSchema, ProjectSchema, type ProjectFormData, type Project, editProjectSchema} from "@/types";
import {isAxiosError} from "axios";

// POST - CREATE A NEW PROJECT
export async function createProject(formData: ProjectFormData) {
    try {
        const { data } = await api.post("/projects", formData);
        return data;
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error, { cause: error });
        }
    }
}

// GET - GET ALL PROJECTS
export async function getProjects(){
    try {
        const { data } = await api.get("/projects");
        const response = dashboardProjectSchema.safeParse(data);
        if (response.success) {
            return response.data;
        }
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error, { cause: error });
        }
    }
}

// GET - GET PROJECT BY ID - FOR EDIT PROJECT VIEW
export async function getProjectById(projectId: Project['_id']){
    try {
        const { data } = await api.get(`/projects/${projectId}`);
        const response = editProjectSchema.safeParse(data);
        if (response.success) {
            return response.data;
        }
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error, { cause: error });
        }
    }
}

// GET - GET PROJECT BY ID - FOR PROJECT DETAILS VIEWS
export async function getFullProject(projectId: Project['_id']){
    try {
        const { data } = await api.get(`/projects/${projectId}`);
        console.log(data);
        const response = ProjectSchema.safeParse(data);
            console.log(response);
        if (response.success) {
            return response.data;
        }
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error, { cause: error });
        }
    }
}

// PUT - UPDATE A PROJECT
type ProjectAPIType = {
    formData: ProjectFormData;
    projectId: Project['_id'];
}

export async function updateProject({ formData, projectId }: ProjectAPIType) {
    try {
        const { data } = await api.put<string>(`/projects/${projectId}`, formData);
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error, { cause: error });
        }
    }
}

// DELETE - DELETE A PROJECT
export async function deleteProject(projectId: Project['_id']){
    try {
        const { data } = await api.delete<string>(`/projects/${projectId}`);
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error, { cause: error });
        }
    }
}