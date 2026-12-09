import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import CreateNote from "./components/CreateNote";
import NotesList from "./components/NoteList";
import{useState}from "react";
interface Note{
    id:number;
    title:string;
    description:string;
  }
function App() {
  const[notes,setNotes]=useState<Note[]>([]);

  function handleAddNote(title:string,description:string){
    setNotes([
  ...notes,
  {
    id: Date.now(),
    title: title,
    description: description
  }
]);
  }
  return(
    <div className="app-container">
      <Sidebar/>

      <main className="main-content">
        <Header/>
        <CreateNote onAddNote={handleAddNote}/>
        <NotesList/>
      </main>
    </div>
  );
}
export default App;