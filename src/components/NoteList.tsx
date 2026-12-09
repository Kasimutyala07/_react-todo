import NoteCard from "./NoteCard";

function NotesList() {
  return (
    <section className="notes-container">
      <h2>Your Notes</h2>

      <div className="notes-grid">
        <NoteCard 
        title="Learning React"
        description="Understand components, props and state."/>
        <NoteCard 
        title="Daily goals"
        description="Practice JavaScript and TypeScript" />
        <NoteCard 
        title="Project task"
        description="Complete the Keep Notes application"/>
      </div>
    </section>
  );
}

export default NotesList;