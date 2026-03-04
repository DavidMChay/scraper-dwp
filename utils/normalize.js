module.exports = function normalize(data, url) {

  let priceNumber = null;

  if (data.price) {
    const clean = data.price.replace(/[^0-9.,]/g, "").replace(",", ".");
    priceNumber = parseFloat(clean);
  }

  return {
    store: data.store,
    url: url,
    name: data.name,
    price: {
      raw: data.price,
      amount: priceNumber
    },
    image: data.image,
    description: data.description,
    rating: data.rating,
    availability: data.availability
  };
};