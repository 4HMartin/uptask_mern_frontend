import {useAuth} from "@/hooks/useAuth.ts";
import Spinner from "@/components/Spinner.tsx";
import ProfileForm from "@/components/profile/ProfileForm.tsx";

export default function ProfileView() {

    const {data, isLoading} = useAuth();
    if (isLoading) {
        return <div className={"w-full flex justify-center items-center"}><Spinner /></div>
    }
    if (data) return <ProfileForm data={data} />;
}