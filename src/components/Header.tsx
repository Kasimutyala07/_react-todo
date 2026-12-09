function Header() {
  return (
<header className="header">
      {/* Search bar*/}
      <div className="search-container">
      <span>search</span>
        <input
        type="text"
        placeholder="search your notes..."
        />
      </div>
      {/*header action*/}
      <div className="header-actions">
        <button>reload</button>
        <button> settings</button>
        <button>my profile</button>
      </div>
      </header>
  );
}
export default Header;