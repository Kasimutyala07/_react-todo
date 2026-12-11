import { useState,useEffect } from "react";
import type { Note } from "../types/note";
interface CreateNoteProps{
    onAddNote:(title:string, description:string, reminder:string | null)=>void;
    editingNote: Note | null;
    onUpdateNote:(id:number,title:string,description:string,reminder:string | null)=>void;
}
function CreateNote({onAddNote
,onUpdateNote,editingNote
}:CreateNoteProps){
    const[title,setTitle]=useState("");
    const[description,setDescription]=useState("");
    const[reminder,setReminder]=useState<string | null>(null);
    useEffect(()=>{
        if(editingNote){
            setTitle(editingNote.title);
            setDescription(editingNote.description);
            setReminder(editingNote.reminder);
        }else{
            setTitle("");
            setDescription("");
            setReminder(null);
        }
    },[editingNote]);
    function handleUpdate(){if(!title.trim() && ! description.trim())
      {alert("Please enter a title or description for the note.");
        return;}
    if(reminder && new Date(reminder) < new Date())
      {alert("Please select a future date and time for the reminder.");
        return;
      }
      if(editingNote){onUpdateNote(editingNote.id,title,description,reminder);
      }
      }

    function handleAdd(){
      if(!title.trim() && !description.trim()){
        alert("Please enter a title or description for the note.");
        return;
      }
      if(reminder && new Date(reminder) < new Date()){
        alert("Please select a future date and time for the reminder.");
        return;
      }
        onAddNote(title,description,reminder);
        setTitle("");
        setDescription("");
        setReminder(null);
    }
    return(

<section className="create-note">
      {/*Note title*/}
      <input
      type="text"
      placeholder="Title"
      className="note-title"
      value={title}
      onChange={(e)=>setTitle(e.target.value)}
      />
      {/*Note description*/}
      <textarea
      placeholder="Take a note..."
      className="note-description"
      value={description}
      onChange={(e)=>setDescription(e.target.value)}
      ></textarea>
      {/*Note reminder*/}
      <input
      type="datetime-local"
        className="note-reminder"
        value={reminder || ""}
        min={new Date(Date.now()-new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16)}
        onChange={(e) => setReminder(e.target.value || null)}
      />
      {/*Note actions*/}
      <div className="note-actions">
        {editingNote ? (
          <button onClick={handleUpdate}>Update Note</button>
        ):(
          <button onClick={handleAdd}>Add Note</button>
        )}
        <button> color</button>
        <button>Reminder</button>
        <button>more</button>
      </div>
    </section>
    );

    }
export default CreateNote;