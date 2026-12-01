import type {Note} from "@/types";
import {formatDate} from "@/utils/utils.ts";

type NoteDetailProps = {
    note: Note
}

export default function NoteDetail({ note }: NoteDetailProps) {
    return (
        <div className={"p-3 flex justify-between items-center"}>
            <div>
                <p>
                    {note.content} - by: <span className={"font-bold"}>{note.createdBy.name}</span>
                </p>
                <p className={"text-xs text-slate-500"}>
                    {formatDate(note.createdAt)}
                </p>
            </div>
        </div>
    )
}