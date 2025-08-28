import React from 'react'
import search_icon from '/search.svg'

const Search = ({searchTerm, setSearchTerm}) => {
  return (
    <div className='search'>
      <div>
        <img src={search_icon} alt="search icon" />
      
        <input 
            type="text" 
            placeholder='Seach through thousands of movies'
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>
    </div>
  )
}

export default Search
