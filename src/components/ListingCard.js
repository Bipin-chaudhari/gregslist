import React from "react";

function ListingCard({ listing, onDelete, onToggleFavorite }) {
    return (
        <div className="listing-card">
            <img src={listing.image} alt={listing.description} width={200} />
            <h3>{listing.description}</h3>
            <p>{listing.location}</p>
            <button onClick={() => onToggleFavorite(listing.id)}>
                {listing.isFavorite ? "⭐" : "☆"}
            </button>
            <button onClick={() => onDelete(listing.id)}>🗑️</button>
        </div>
    );
}

export default ListingCard;
