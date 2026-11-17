import NewPasswordForm from "@/components/auth/NewPasswordForm.tsx";
import NewPasswordToken from "@/components/auth/NewPasswordToken.tsx";
import {useState} from "react";
import type {ConfirmToken} from "@/types";

export default function NewPasswordView( ) {
    const [token, setToken] = useState<ConfirmToken['token']>("");
    const [isValidToken, setIsValidToken] = useState<boolean>(false);

    return (
        <>
            <h1 className="text-5xl font-black text-white">Reset password</h1>
            <p className="text-2xl font-light text-white mt-5">
                Enter the code you received {''}
                <span className=" text-fuchsia-500 font-bold"> by email</span>
            </p>
            {!isValidToken ?
                <NewPasswordToken token={token} setToken={setToken} setIsValidToken={setIsValidToken} />
                :
                <NewPasswordForm token={token} />
            }
        </>
    )
}