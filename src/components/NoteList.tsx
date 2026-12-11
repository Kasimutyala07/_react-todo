import NoteCard from "./NoteCard";
import type{ Note } from "../types/note";

interface NotesListProps {
  notes: Note[];
  onDeleteNote: (id: number) => void;
  onEditNote: (id: number) => void;
  onArchiveNote: (id: number) => void;
  onColorChange: (id: number, color: string) => void;
  onRestoreNote: (id: number) => void;
  isTrash: boolean;
}
function NotesList({ notes, onDeleteNote, onEditNote, onArchiveNote, onColorChange, onRestoreNote, isTrash }
  : NotesListProps) {
  return (
    <section className="notes-container">
      <h2>Your Notes</h2>

      <div className="notes-grid">
        {notes.length === 0 ? (
          <p>No notes to display.</p>
        ) :
          notes.map((note) => (
            <NoteCard
              key={note.id}
              title={note.title}
              description={note.description}
            color={note.color}
            archived={note.archived}
            onDelete={() => onDeleteNote(note.id)}
            onEdit={() => onEditNote(note.id)}
            onArchive={() => onArchiveNote(note.id)}
            onColorChange={(color) => onColorChange(note.id, color)}
            onRestore={() => onRestoreNote(note.id)}
            isTrash={isTrash}
            reminder={note.reminder}
          />
        ))}
      </div>
    </section>
  );
}


export default NotesList;