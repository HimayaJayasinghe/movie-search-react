import React, {use, useEffect,useState } from 'react'
import Search from './Components/Search'
import Spinner from './Components/Spinner';
import MovieCard from './Components/MovieCard';
import { useDebounce } from 'react-use';
import { updateSearchCount } from './appwrite';

const API_BASE_URL = 'https://api.themoviedb.org/3';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  }
};

const App = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const[errorMessage, setErrorMessage] = useState('');

  const[movieList, setMovieList] = useState([]);

  const[loading, setLoading] = useState(false);

  useDebounce(() => setDebouncedSearchTerm(searchTerm), 500, [searchTerm]);

  const[debouncedSearchTerm, setDebouncedSearchTerm] = useState('');



  const fetchMovies = async (query = '' ) => {

    setLoading(true);
    setErrorMessage('');

    try {
     
      const endpoint = query
      ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
      : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;

      const response = await fetch(endpoint, API_OPTIONS);
    
      if(!response.ok){
        throw new Error('failed to fetch movies');
      }

      const data = await response.json();
      
      if(data.Response === "False"){
        setErrorMessage(data.Error ||'failed to fetch movies ');
        setMovieList([]);
        return;
      }

      setMovieList(data.results || []);

      
      if(query && data.results.length > 0){
        await updateSearchCount(query, data.results[0]);
      }



    
    }catch(error){
      console.error('Error fetching movies:', error);
      setErrorMessage('Failed to fetch movies. Please try again later.');
    } finally{
      setLoading(false);
    }
  }

useEffect(() => {
  fetchMovies(debouncedSearchTerm);
},[debouncedSearchTerm]);

  return (
    <main>

      <div className="pattern"/>
      
      <div className="wrapper">

      <header>
        <img src="./hero-img.png" alt="Herro Banner"></img>
        <h1> Find <span className="text-gradient">movies </span> you'll enjoy without the Hassle</h1>
      
 
<Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
  </header>


<section className="all-movies">
  <h2 className="mt-[40px]">All Movies</h2>

  {loading ? (
    <Spinner />
  ) : errorMessage ? (
    <p className="text-red-500">{errorMessage}</p>
  ) : (
    <ul>
      {movieList.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
        ))}
    </ul>
  )
  }
</section>

    </div>
    </main>
  )
}

export default App
