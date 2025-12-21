export function fetchProducts() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: 1,
          title: "Macbook",
          price: 1999,
          image: "https://via.placeholder.com/150",
          inStock: true,
        },
        {
          id: 2,
          title: "Iphone",
          price: 899,
          image: "https://via.placeholder.com/150",
          inStock: false,
        },
        {
          id: 3,
          title: "Airpods",
          price: 249,
          image: "https://via.placeholder.com/150",
          inStock: true,
        },
        {
          id: 4,
          title: "Ipad",
          price: 1299,
          image: "https://via.placeholder.com/150",
          inStock: true,
        },
      ]);
    }, 2000);
  });
}
