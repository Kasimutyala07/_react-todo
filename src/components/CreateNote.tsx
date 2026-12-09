import { useState } from "react";
interface CreateNoteProps{
    onAddNote:(title:string, description:string)=>void;
}
function CreateNote({onAddNote}:CreateNoteProps){
    const[title,setTitle]=useState("");
    const[description,setDescription]=useState("");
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
      {/*Note actions*/}
      <div className="note-actions">
        <button onClick={()=> onAddNote(title,description)}>Add Note</button>
        <button> color</button>
        <button>Reminder</button>
        <button>more</button>
      </div>
    </section>
    );
}
export default CreateNote;