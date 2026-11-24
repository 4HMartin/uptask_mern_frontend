import type {Project, TeamMember} from "@/types";

export const isManager = (manager: Project['manager'], user: TeamMember['_id']) => manager === user;