import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import CreateNote from "./components/CreateNote";
import NotesList from "./components/NoteList";
import{useState}from "react";
import type { Note } from "./types/note";
function App() {
  const[notes,setNotes]=useState<Note[]>([]);
  const[editingNote,setEditingNote]=useState<Note|null>(null);
  function handleEditNote(id:number){
    const noteToEdit=notes.find((note)=>note.id===id);

    if(noteToEdit){
      console.log("EditingNote:",noteToEdit);
      setEditingNote(noteToEdit);
    }
    }
    function handleUpdateNote(id:number,title:string,description:string,reminder:string | null){
      setNotes(notes.map((note) => (note.id === id ? { ...note, title, description, reminder } : note)));
      setEditingNote(null);
  }
  function handleArchiveNote(id:number){
    setNotes(notes.map((note) => (note.id === id ? { ...note, archived: !note.archived } : note)));
  }
  function handleColorChange(id:number){
  setNotes(notes.map((note) => (note.id === id ? { ...note, color: note.color === 'yellow' ? 'blue' : 'yellow' } : note)));
  }
  function handleAddNote(title:string,description:string,reminder:string | null){
    setNotes([
  ...notes,
  {
    id: Date.now(),
    title: title,
    description: description,
    archived: false,
    color: 'yellow',
    reminder: reminder,

  }
]);
  }

  function handleDeleteNote(id: number) {
    setNotes(notes.filter((note) => note.id !== id));
  }
  const activeNotes = notes.filter((note) => !note.archived);
  const archivedNotes = notes.filter((note) => note.archived);
  const [currentView, setCurrentView] = useState('notes');
  const reminderNotes = notes.filter((note) => note.reminder !== null && note.reminder !== '');
 console.log("Current View:", currentView);
console.log("All Notes:", notes);
console.log("Reminder Notes:", reminderNotes);

return(
    <div className="app-container">
      <Sidebar onViewChange={setCurrentView} />

      <main className="main-content">
        <Header/>
        {currentView ==="notes" && (
          <CreateNote
            onAddNote={handleAddNote}
            onUpdateNote={handleUpdateNote}
            editingNote={editingNote}
          />
        )}
        <NotesList
          notes={currentView === "archive" ? archivedNotes : currentView === "reminders"? reminderNotes : activeNotes}
          onDeleteNote={handleDeleteNote}
          onEditNote={handleEditNote}
          onArchiveNote={handleArchiveNote}
          onColorChange={handleColorChange}
        />
      </main>
    </div>
  );
}
export default App;