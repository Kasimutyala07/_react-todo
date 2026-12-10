interface SidebarProps {
  onViewChange: (view: string) => void;
}
function Sidebar({ onViewChange }: SidebarProps) {
  return (
<aside className="sidebar">
      <h2>Keep Notes</h2>
      <nav className="sidebar-nav">
        <ul>
        <li onClick={() => onViewChange('notes')}>Notes</li>
        <li onClick={() => onViewChange('reminders')}>Reminders</li>
        <li onClick={() => onViewChange('archive')}>Archive</li>
        <li onClick={() => onViewChange('trash')}>Trash</li>
        </ul>
      </nav>
    </aside>
  );
}
export default Sidebar;