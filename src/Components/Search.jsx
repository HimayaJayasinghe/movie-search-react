import React from 'react'

const Search = ({searchTerm, setSearchTerm}) => {
  return (
    <div className="search">
        <div>
           <img src="./searchinput.png" alt="Search Icon"></img> 
           <img src='search.png' alt='Search Icon Mobile'></img>

           <input
            type="text"
            placeholder="Search through thousands of movies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
           />
        </div>
    </div>
  )
}

export default Search
