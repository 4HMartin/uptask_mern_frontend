import {isAxiosError} from "axios";
import api from "@/lib/axios.ts";
import {type Project, type TeamMember, type TeamMemberForm, teamMembersSchema} from "@/types";

// POST - GET USER BY EMAIL
export async function findUserByEmail({projectId, formData}: {projectId: Project['_id'], formData: TeamMemberForm}) {
    try {
        const { data } = await api.post(`/projects/${projectId}/team/find`, formData);
        return data;
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error, {cause: error});
        }
    }
}

// POST - ADD USER TO PROJECT
export async function addUserToProject({projectId, id}: {projectId: Project['_id'], id: TeamMember['_id']}) {
    try {
        const { data } = await api.post<string>(`/projects/${projectId}/team`, {id});
        return data;
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error, {cause: error});
        }
    }
}

// GET - GET PROJECT TEAM MEMBERS
export async function getTeamMembers(projectId: Project['_id']) {
    try {
        const { data } = await api.get(`/projects/${projectId}/team`);
        const result = teamMembersSchema.safeParse(data);
        if (result.success) {
            return result.data
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error, {cause: error});
        }
    }
}

// DELETE - REMOVE MEMBER FROM TEAM BY ID
export async function deleteMember({projectId, userId}: {projectId: Project['_id'], userId: TeamMember['_id']}) {
    try {
        const { data } = await api.delete<string>(`/projects/${projectId}/team/${userId}`);
        return data;
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error, {cause: error});
        }
    }
}