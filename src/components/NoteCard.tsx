
interface NoteCardProps{
    title:string;
    description:string;
    color:string;
    onDelete:()=>void;
    onEdit:()=>void;
    onArchive:()=>void;
    onColorChange:()=>void;
    archived:boolean;
    

}
function NoteCard({title,description,color,archived,onDelete,onEdit,onArchive,onColorChange}:NoteCardProps){
    return(
 <div className="note-card" style={{backgroundColor:color}}>
          <h3>{title}</h3>
          <p>{description}</p>

          <div className="note-card-actions">
            <button onClick={onColorChange}>Color</button>
            <button onClick={onArchive}>{archived ? "Unarchive" : "Archive"}</button>
            <button onClick={onEdit}>Edit</button>
            <button onClick={onDelete}>Delete</button>
          </div>
        </div>
    );
}
export default NoteCard;