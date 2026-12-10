import NoteCard from "./NoteCard";
import type{ Note } from "../types/note";

interface NotesListProps {
  notes: Note[];
  onDeleteNote: (id: number) => void;
  onEditNote: (id: number) => void;
  onArchiveNote: (id: number) => void;
  onColorChange: (id: number) => void;
}
function NotesList({ notes, onDeleteNote, onEditNote, onArchiveNote, onColorChange }: NotesListProps) {
  return (
    <section className="notes-container">
      <h2>Your Notes</h2>

      <div className="notes-grid">
        {notes.map((note) => (
          <NoteCard
            key={note.id}
            title={note.title}
            description={note.description}
            color={note.color}
            archived={note.archived}
            onDelete={() => onDeleteNote(note.id)}
            onEdit={() => onEditNote(note.id)}
            onArchive={() => onArchiveNote(note.id)}
            onColorChange={() => onColorChange(note.id)}
          />
        ))}
      </div>
    </section>
  );
}


export default NotesList;