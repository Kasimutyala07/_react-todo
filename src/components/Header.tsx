interface HeaderProps {
  onSearch: (value: string) => void;
  onSettings: () => void;
}

function Header({ onSearch, onSettings }: HeaderProps) {
  return (
<header className="header">
      {/* Search bar*/}
      <div className="search-container">
      <span>search</span>
        <input
        type="text"
        placeholder="search your notes..."
        onChange={(e) => onSearch(e.target.value)}
        />
      </div>
      {/*header action*/}
      <div className="header-actions">
        <button onClick={onSettings}> settings</button>
        <button>my profile</button>
      </div>
      </header>
  );
}
export default Header;