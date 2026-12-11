
interface NoteCardProps{
    title:string;
    description:string;
    color:string;
    onDelete:()=>void;
    onEdit:()=>void;
    onArchive:()=>void;
    onColorChange:(color:string)=>void;
    archived:boolean;
    onRestore?:()=>void;
    isTrash:boolean;
    reminder:string | null;

}


function NoteCard({title,description,color,archived,onDelete,onEdit,onArchive,onColorChange,onRestore,isTrash,reminder}:NoteCardProps){
    const colors=["yellow","blue","green","pink","orange", "red","purple","gray", "lightblue","lightgreen","lightpink","lightorange","lightred","lightpurple","lightgray"];
  function changeRandomColor() {
  const randomColor =
    colors[Math.floor(Math.random() * colors.length)];

  onColorChange(randomColor);
}
    return(
 <div className="note-card" style={{backgroundColor:color}}
 onClick={changeRandomColor}>
          <h3>{title}</h3>
          <p>{description}</p>
          {reminder && (
            <p className="note-reminder">Reminder: {reminder}</p>
          )}


          <div className="note-card-actions">
            <button onClick={(e) => { e.stopPropagation(); onArchive(); }}>{archived ? "Unarchive" : "Archive"}</button>
            <button onClick={(e) => { e.stopPropagation(); onEdit(); }}>Edit</button>
            <button onClick={(e) => { e.stopPropagation(); onDelete(); }}>Delete</button>
           {isTrash && ( <button onClick={(e) => { e.stopPropagation(); onRestore?.(); }}>Restore</button>)}
          </div>
        </div>
    );

}
export default NoteCard;