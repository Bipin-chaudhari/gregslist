import React from "react";
import ListingCard from "./ListingCard";

function ListingsContainer({ listings, onDelete, onToggleFavorite }) {
  return (
    <div className="listings-container">
      {listings.map((listing) => (
        <ListingCard
          key={listing.id}
          listing={listing}
          onDelete={onDelete}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}

export default ListingsContainer;
