import React from "react";
import { SquarePen, Trash } from "lucide-react";

export default function CardNote({ note, onDelete, setNoteEdit }) {
  return (
    <div className="w-70 bg-yellow-200 rounded-md shadow-lg p-4">
      <h4 className="text-lg font-bold text-gray-800 mb-1">{note.titre}</h4>
      <div className="overflow-y-auto h-40">
        <p className="text-sm text-gray-700 mb-4 break-words">{note.contenu}</p>
      </div>
      <div className="flex justify-end gap-2">
        <button
          onClick={() => onDelete(note._id)}
          className="btn btn-xs btn-ghost text-red-500"
        >
          <Trash size={16} />
        </button>
        <button
          onClick={() => setNoteEdit(note)}
          className="btn btn-xs btn-ghost text-blue-500"
        >
          <SquarePen size={16} />
        </button>
      </div>
    </div>
  );
}
