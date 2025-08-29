import React from "react";
import { ListGroup, Image } from "react-bootstrap";

/*Returns a unique ID for an itunes item.  */
const getItemId = (item) =>
  item.trackId ||
  item.collectionId ||
  item.artistId ||
  item.wrapperType + item.artistName;

/*
  Results list displays the list of results after searching from our iTunes API. 
  Users can also add or remove favourites from this list. */
const ResultsList = ({
  results,
  favourites = [],
  onAddFavourite,
  onRemoveFavourite,
}) => {
  return (
    <div className="mt-4">
      <h4>Search Results</h4>
      <ListGroup variant="flush">
        {results.map((item) => {
          const itemId = getItemId(item);
          const isFavourited = favourites.some(
            (fav) => getItemId(fav) === itemId
          );

          return (
            <ListGroup.Item key={itemId} className="d-flex align-items-center">
              <Image
                src={item.artworkUrl100}
                alt={item.trackName || item.collectionName}
                rounded
                style={{
                  width: "60px",
                  height: "60px",
                  objectFit: "cover",
                  marginRight: "1rem",
                }}
              />
              <div>
                <h5 className="mb-1">
                  {item.trackName || item.collectionName}
                </h5>
                <small className="text-muted">
                  <strong>Artist:</strong> {item.artistName} <br />
                  <strong>Release:</strong>{" "}
                  {new Date(item.releaseDate).toLocaleDateString()}
                </small>
                <div className="mt-2">
                  {isFavourited ? (
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => onRemoveFavourite(itemId)}
                    >
                      Remove Favourite
                    </button>
                  ) : (
                    <button
                      className="btn btn-outline-primary btn-sm"
                      onClick={() => onAddFavourite(item)}
                    >
                      Add to Favourites
                    </button>
                  )}
                </div>
              </div>
            </ListGroup.Item>
          );
        })}
      </ListGroup>
    </div>
  );
};

export default ResultsList;
