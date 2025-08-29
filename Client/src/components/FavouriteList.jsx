import React from "react";
import { ListGroup, Image } from "react-bootstrap";

/*component to display our favourites list once our user has selected
at least 1 favourite. If no favourites exist, shows a placeholder message. 
*/

/*Returns a unique ID for an itunes item.  */
const getItemId = (item) =>
  item.trackId ||
  item.collectionId ||
  item.artistId ||
  item.wrapperType + item.artistName;

const FavouriteList = ({ favourites, onRemoveFavourite }) => {
  return (
    <div className="mt-5">
      <h4>Your Favourites</h4>
      {favourites.length === 0 ? (
        <p className="text-muted">
          No favourites yet. Add some from the search results!
        </p>
      ) : (
        <ListGroup variant="flush">
          {favourites.map((item) => {
            const itemId = getItemId(item);

            return (
              <ListGroup.Item
                key={itemId}
                className="d-flex align-items-center"
              >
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
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => onRemoveFavourite(itemId)}
                    >
                      Remove Favourite
                    </button>
                  </div>
                </div>
              </ListGroup.Item>
            );
          })}
        </ListGroup>
      )}
    </div>
  );
};

export default FavouriteList;
