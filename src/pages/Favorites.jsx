// Import Link from React Router.
// Link allows navigation without refreshing the entire application.
import { Link } from "react-router-dom";

// Favorites receives data from App.jsx through props.
//
// favorites:
// An array containing the products that the user saved.
//
// removeFavorite:
// A function that removes a selected product from favorites.
export default function Favorites({
  favorites = [],
  removeFavorite,
}) {
  return (
    <main className="favorites-page">
      {/* Main page heading */}
      <h1>Favorite Products</h1>

      {/*
        Conditional rendering:

        If the favorites array is empty, display an empty message.

        Otherwise, display all favorite products.
      */}
      {favorites.length === 0 ? (
        <section className="empty-favorites">
          <p>You have not added any favorite products yet.</p>

          {/* Navigate back to the home page */}
          <Link to="/">Browse Products</Link>
        </section>
      ) : (
        <section className="favorites-grid">
          {/*
            map() creates one product card
            for every product in the favorites array.
          */}
          {favorites.map((product) => (
            <article
              className="favorite-card"
              key={product.id}
            >
              {/* Display the product image */}
              <img
                src={product.thumbnail}
                alt={product.title}
              />

              {/* Display the product title */}
              <h2>{product.title}</h2>

              {/* Display the product category */}
              <p>
                <strong>Category:</strong>{" "}
                {product.category}
              </p>

              {/* Display the product price */}
              <p>
                <strong>Price:</strong> $
                {product.price}
              </p>

              {/* Display the product rating */}
              <p>
                <strong>Rating:</strong>{" "}
                {product.rating}
              </p>

              {/*
                Navigate to the details page.

                The driver must use the same route:
                /products/:id
              */}
              <Link to={`/products/${product.id}`}>
                View Details
              </Link>

              {/*
                Only display the remove button when
                App.jsx provides removeFavorite.
              */}
              {removeFavorite && (
                <button
                  type="button"
                  onClick={() =>
                    removeFavorite(product.id)
                  }
                >
                  Remove from Favorites
                </button>
              )}
            </article>
          ))}
        </section>
      )}
    </main>
  );
}