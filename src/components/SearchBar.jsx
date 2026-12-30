export default function SearchBar({ searchText, onSearch, categories }) {
  return (
    <div className="toolbar">
      <div className="wrap">
        <div className="search">
          <input
            type="text"
            aria-label="Search dishes"
            placeholder="Search dishes, e.g. paneer"
            value={searchText}
            onChange={(event) => onSearch(event.target.value)}
          />
          {searchText && (
            <button type="button" onClick={() => onSearch('')}>
              Clear
            </button>
          )}
        </div>

        <nav className="chips" aria-label="Menu categories">
          {categories.map((category) => (
            <a key={category.id} href={`#${category.id}`}>
              {category.name}
            </a>
          ))}
        </nav>
      </div>
    </div>
  )
}
