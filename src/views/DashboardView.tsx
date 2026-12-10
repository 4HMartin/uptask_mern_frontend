import { Fragment } from 'react';
import { Menu, MenuButton, MenuItem, MenuItems, Transition } from '@headlessui/react';
import { EllipsisVerticalIcon } from '@heroicons/react/20/solid';
import {Link, useLocation, useNavigate} from 'react-router-dom';
import { useQuery } from "@tanstack/react-query";
import {getProjects} from "@/api/ProjectAPI.ts";
import {useAuth} from "@/hooks/useAuth.ts";
import {isManager} from "@/utils/policies.ts";
import Spinner from "@/components/Spinner.tsx";
import DeleteProjectModal from "@/components/projects/DeleteProjectModal.tsx";
import {toast} from "react-toastify";

export default function DashboardView() {

    const { data: userData, isLoading: authLoading } = useAuth();

    const { data, isLoading } = useQuery({
        queryKey: ['projects'],
        queryFn: getProjects
    })

    const navigate = useNavigate();
    const location = useLocation();

    const handleDeleteProject = (projectId: string) => {
        if (userData?.email === 'uptask@4hmartin.com') {
            toast.error('Nice try...')
        } else {
            navigate(location.pathname + `?deleteProject=${projectId}`)
        }
    }

    if (isLoading && authLoading) return <div className={"w-full flex justify-center"}><Spinner /></div>;
    if (data && userData) return (
        <>
            <h1 className={"text-5xl font-black"}>
                My Projects
            </h1>
            <p className={"text-2xl font-light text-gray-500 mt-5"}>
                Manage your projects
            </p>

            <nav className={"my-5"}>
                <Link
                    to="/projects/create"
                    className={"bg-purple-400 hover:bg-purple-500 px-10 py-3 text-white text-xl font-bold cursor-pointer transition-colors"}
                >New Project</Link>
            </nav>

            {data.length ? (
                <ul role="list" className="divide-y divide-gray-100 border border-gray-100 mt-10 bg-white shadow-lg">
                    {data.map((project) => (
                        <li key={project._id} className="flex justify-between gap-x-6 px-5 py-10">
                            <div className="flex min-w-0 gap-x-4">
                                <div className="min-w-0 flex-auto space-y-2">
                                    <div className={"mb-2"}>
                                        {isManager(project.manager, userData._id) ?
                                            <p className={"font-bold text-xs uppercase bg-indigo-50 text-indigo-500 border-2 border-indigo-500 rounded-lg inline-block py-1 px-5 tracking-wide"}>Manager</p> :
                                            <p className={"font-bold text-xs uppercase bg-green-50 text-green-500 border-2 border-green-500 rounded-lg inline-block py-1 px-5 tracking-wide"}>Team Member</p>
                                        }
                                    </div>
                                    <Link to={`/projects/${project._id}`}
                                          className="text-gray-600 cursor-pointer hover:underline text-3xl font-bold"
                                    >{project.projectName}</Link>
                                    <p className="text-sm text-gray-400">
                                        Client: {project.clientName}
                                    </p>
                                    <p className="text-sm text-gray-400">
                                        {project.description}
                                    </p>
                                </div>
                            </div>

                            <div className="flex shrink-0 items-center gap-x-6">
                                <Menu as="div" className="relative flex-none">
                                    <MenuButton className="-m-2.5 block p-2.5 text-gray-500 hover:text-gray-900">
                                        <span className="sr-only">options</span>
                                        <EllipsisVerticalIcon className="h-9 w-9" aria-hidden="true" />
                                    </MenuButton>
                                    <Transition as={Fragment} enter="transition ease-out duration-100"
                                                enterFrom="transform opacity-0 scale-95" enterTo="transform opacity-100 scale-100"
                                                leave="transition ease-in duration-75" leaveFrom="transform opacity-100 scale-100"
                                                leaveTo="transform opacity-0 scale-95">
                                        <MenuItems
                                            className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white py-2 shadow-lg ring-1 ring-gray-900/5 focus:outline-none"
                                        >
                                            <MenuItem>
                                                <Link to={`/projects/${project._id}`}
                                                      className='block px-3 py-1 text-sm leading-6 text-gray-900'>
                                                    View Project
                                                </Link>
                                            </MenuItem>

                                            {isManager(project.manager, userData._id) &&
                                            <>
                                                <MenuItem>
                                                    <Link to={`/projects/${project._id}/edit`}
                                                          className='block px-3 py-1 text-sm leading-6 text-gray-900'>
                                                        Edit Project
                                                    </Link>
                                                </MenuItem>
                                                <MenuItem>
                                                    <button
                                                        type='button'
                                                        disabled={userData.email === 'uptask@4hmartin.com'}
                                                        className='block px-3 py-1 text-sm leading-6 text-red-500 disabled:opacity-40 disabled:cursor-not-allowed'
                                                        onClick={() => handleDeleteProject(project._id)}
                                                    >
                                                        Delete Project
                                                    </button>
                                                </MenuItem>
                                            </>
                                            }
                                        </MenuItems>
                                    </Transition>
                                </Menu>
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className={"text-center py-20"}>
                    There are no projects yet {' '}
                    <Link to="/projects/create" className={"text-fuchsia-600 font-bold"}>
                        Create project
                    </Link>
                </p>
            )}

            <DeleteProjectModal />
        </>
    )
}