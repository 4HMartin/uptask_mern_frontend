import {getUser} from "@/api/AuthAPI.ts";
import {useQuery} from "@tanstack/react-query";

export const useAuth = () => {
    const {data, isError, isLoading} = useQuery({
        queryKey: ["user"],
        queryFn: getUser,
        refetchOnWindowFocus: false,
        retry: 1
    });
    return {data, isError, isLoading};
}
