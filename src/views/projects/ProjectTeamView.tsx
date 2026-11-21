import {Link, useNavigate, useParams} from "react-router-dom";
import AddMemberModal from "@/components/team/AddMemberModal.tsx";

export default function ProjectTeamView() {

    const navigate = useNavigate();

    const params = useParams();
    const projectId = params.projectId!;

    return (
        <>
            <Link to={`/projects/${projectId}`} className={"text-slate-700 hover:text-purple-500 transition-colors"}>
                {'< '}Back to project
            </Link>
            <h1 className={"text-5xl font-black mt-2"}>Manage Team</h1>
            <p className={"text-2xl font-light text-gray-500 mt-5"}>
                Manage the team for this project
            </p>

            <nav className={"my-5 flex gap-3"}>
                <button
                    type="button"
                    className={"bg-purple-400 hover:bg-purple-500 px-10 py-3 text-white text-xl font-bold cursor-pointer transition-colors"}
                    onClick={() => navigate('?addMember=true')}
                >
                    Add Member
                </button>
            </nav>

            <AddMemberModal />
        </>
    )
}