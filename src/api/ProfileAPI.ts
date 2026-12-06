
// PUT - UPDATE USER PROFILE DATA
import api from "@/lib/axios.ts";
import {isAxiosError} from "axios";
import type {UpdateCurrentPasswordForm, UserProfileForm} from "@/types";

// PUT - UPDATE PROFILE INFO
export async function updateProfile(formData: UserProfileForm) {
    try {
        const { data } = await api.put<string>("/auth/profile", formData);
        return data;
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error, {cause: error});
        }
    }
}

// POST - UPDATE PASSWORD
export async function changePassword(formData: UpdateCurrentPasswordForm) {
    try {
        const { data } = await api.post<string>("/auth/update-password", formData);
        return data;
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error, {cause: error});
        }
    }
}