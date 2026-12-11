import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import CreateNote from "./components/CreateNote";
import NotesList from "./components/NoteList";
import{useState}from "react";
import type { Note } from "./types/note";
import Settings from "./components/Settings";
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
  function handleColorChange(id:number,color:string){
  setNotes(notes.map((note) => (note.id === id ? { ...note, color } : note)));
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
    trashed: false

  }
]);
  }

  function handleDeleteNote(id: number) {
    setNotes(notes.map((note) => note.id === id? { ...note, trashed: true } : note));
  }
  function handleRestoreNote(id: number) {
    setNotes(notes.map((note) => note.id === id ? { ...note, trashed: false } : note));
  }
  const activeNotes = notes.filter((note) => !note.archived && !note.trashed);
  const archivedNotes = notes.filter((note) => note.archived && !note.trashed);
  const [currentView, setCurrentView] = useState('notes');
  const reminderNotes = notes.filter((note) => note.reminder !== null && note.reminder !== "" && !note.trashed);
 const trashedNotes = notes.filter((note) => note.trashed);
 const [searchText, setSearchText] = useState("");
 const filteredNotes =  activeNotes.filter((note) =>
    note.title.toLowerCase().includes(searchText.toLowerCase()) ||
 note.description.toLowerCase().includes(searchText.toLowerCase())
 );

console.log("Current View:", currentView);
console.log("All Notes:", notes);
console.log("Reminder Notes:", reminderNotes);

return(
    <div className="app-container">
      <Sidebar onViewChange={setCurrentView} />

      <main className="main-content">
        <Header onSearch={setSearchText}
        onSettings={()=>setCurrentView('settings')} />
        {currentView ==="notes" && (
          <CreateNote
            onAddNote={handleAddNote}
            onUpdateNote={handleUpdateNote}
            editingNote={editingNote}
          />
        )}
        {currentView === "settings" && <Settings />}
        {["notes", "archive", "reminders", "trash"].includes(currentView) && (
          <NotesList
            notes={currentView === "archive" ? archivedNotes : currentView === "reminders"
            ? reminderNotes : currentView === "trash"
            ? trashedNotes : filteredNotes}
            onDeleteNote={handleDeleteNote}
            onEditNote={handleEditNote}
            onArchiveNote={handleArchiveNote}
            onColorChange={handleColorChange}
            onRestoreNote={handleRestoreNote}
            isTrash={currentView === "trash"}
          />
        )}
      </main>
    </div>
  );
}
export default App;