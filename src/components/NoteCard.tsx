
interface NoteCardProps{
    title:string;
    description:string;
}
function NoteCard({title,description}:NoteCardProps){
    return(
 <div className="note-card">
          <h3>{title}</h3>
          <p>{description}</p>

          <div className="note-card-actions">
            <button>color</button>
            <button>Archive</button>
            <button>Delete</button>
          </div>
        </div>
    );
}
export default NoteCard;