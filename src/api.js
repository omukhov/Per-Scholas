export async function getItems(query) {
  let response;

  if (query) {
    response = await fetch(
      `https://dummyjson.com/products/search?q=${query}`
    );
  } else {
    response = await fetch("https://dummyjson.com/products");
  }

  const data = await response.json();

  return data.products;
}

export async function getItemDetails(id) {
  const response = await fetch(
    `https://dummyjson.com/products/${id}`
  );

  const data = await response.json();

  return data;
}