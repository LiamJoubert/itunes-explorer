import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import SearchBar from "./components/SearchBar";
import ResultsList from "./components/ResultsList";
import FavouriteList from "./components/FavouriteList";

/*
App Component, our main container for our app. 
App manages search results, favourites and communicates with the backend. 

Uses states to store search results and favourites. And uses a static JWT
Token to authorize requests.*/

const App = () => {
  const [results, setResults] = useState([]);
  const [favourites, setFavourites] = useState([]);
  const STATIC_TOKEN = import.meta.env.VITE_API_TOKEN;

  const handleSearch = async (Term, Media) => {
    const res = await fetch(
      `http://localhost:8000/api/search?term=${encodeURIComponent(
        Term
      )}&media=${Media}&limit=50`,
      {
        headers: {
          Authorization: `Bearer ${STATIC_TOKEN}`,
        },
      }
    );

    const data = await res.json();
    setResults(data.results || []);
  };

  const getItemId = (item) =>
    item.trackId ||
    item.collectionId ||
    item.artistId ||
    item.wrapperType + item.artistName;

  const addToFavourites = (item) => {
    const itemId = getItemId(item);
    if (!favourites.find((fav) => getItemId(fav) === itemId)) {
      setFavourites([...favourites, item]);
    }
  };

  const removeFromFavourites = (id) => {
    setFavourites(favourites.filter((item) => getItemId(item) !== id));
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">iTunes Explorer</h1>
      <p className="text-muted text-center">
        Search for music, movies, podcasts and more.
      </p>

      <SearchBar onSearch={handleSearch} />
      {favourites.length > 0 && (
        <FavouriteList
          favourites={favourites}
          onRemoveFavourite={removeFromFavourites}
        />
      )}
      <ResultsList
        results={results}
        favourites={favourites}
        onAddFavourite={addToFavourites}
        onRemoveFavourite={removeFromFavourites}
      />
    </div>
  );
};

export default App;
