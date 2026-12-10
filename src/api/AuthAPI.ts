import api from "@/lib/axios.ts";
import {
    type UserRegistrationForm,
    type ConfirmToken,
    type RequestConfirmationCodeForm,
    type UserLoginForm,
    type ForgotPasswordForm,
    type NewPasswordForm, userSchema, type CheckPasswordForm
} from "@/types";
import {isAxiosError} from "axios";

// POST - CREATE AN ACCOUNT
export async function createAccount(formData: UserRegistrationForm) {
    try {
        const url = "/auth/create-account";
        const { data } = await api.post<string>(url, formData);
        return data;
    } catch (error) {
        if (isAxiosError(error) && error.response) {
           throw new Error(error.response.data.error, {cause: error});
        }
    }
}

// POST - CONFIRM AN ACCOUNT BY CHECKING THE TOKEN
export async function confirmAccount(token: ConfirmToken) {
    try {
        const url = "/auth/confirm-account";
        const { data } = await api.post<string>(url, token);
        return data;
    } catch (error) {
        if (isAxiosError(error) && error.response) {
           throw new Error(error.response.data.error, {cause: error});
        }
    }
}

// POST - REQUEST CONFIRMATION TOKEN
export async function requestConfirmationCode(formData: RequestConfirmationCodeForm) {
    try {
        const url = "/auth/request-code";
        const { data } = await api.post<string>(url, formData);
        return data;
    } catch (error) {
        if (isAxiosError(error) && error.response) {
           throw new Error(error.response.data.error, {cause: error});
        }
    }
}

// POST - AUTHENTICATE THE USER
export async function authenticateUser(formData: UserLoginForm) {
    try {
        const url = `/auth/login`;
        const response = await api.post<string>(url, formData);
        // Save jwt on localStorage
        localStorage.setItem("AUTH_TOKEN", response.data);
        return response.status;
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data, {cause: error});
        }
    }
}

// POST - FORGOT PASSWORD WORKFLOW
export async function forgotPassword(formData: ForgotPasswordForm) {
    try {
        const url = `/auth/forgot-password`;
        const { data } = await api.post<string>(url, formData);
        return data;
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error, {cause: error});
        }
    }
}

// POST - VALIDATE TOKEN
export async function validateToken(token: ConfirmToken) {
    try {
        const url = `/auth/validate-token`;
        const { data } = await api.post<string>(url, token);
        return data;
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error, {cause: error});
        }
    }
}

// POST - UPDATE PASSWORD WITH TOKEN
export async function updatePasswordWithToken({token, formData}: {token: ConfirmToken['token'], formData: NewPasswordForm}) {
    try {
        const url = `/auth/update-password/${token}`;
        const { data } = await api.post<string>(url, formData);
        return data;
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error, {cause: error});
        }
    }
}

// GET - GET USER INFO
export async function getUser() {
    try {
        const { data } = await api.get("/auth/user");
        const response = userSchema.safeParse(data);
        if (response.success) {
            return response.data;
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error, {cause: error});
        }
    }
}

// POST - CHECK PASSWORD
export async function checkPassword(formData: CheckPasswordForm) {
    try {
        const url = `/auth/check-password`;
        const { data } = await api.post<string>(url, formData);
        return data;
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error, {cause: error});
        }
    }
}