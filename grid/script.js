const products = [
  { name: "Phone", image: "images/image copy 3.png", price: "82,900" },
  { name: "Laptop", image: "images/image copy 2.png", price: "47,112" },
  { name: "Tablet", image: "images/image copy.png", price: "47,112" },
  { name: "Watch", image: "images/image.png", price: "3,999" }
];

const heading = document.createElement("h1");
heading.textContent = "Products";
document.body.appendChild(heading);

const gridcontainer = document.createElement("div");
gridcontainer.className = "gridcontainer";

products.forEach(p => {
  const griditem = document.createElement("div");
  griditem.className = "griditem";

  const title = document.createElement("h3");
  title.textContent = p.name;

  const img = document.createElement("img");
  img.src = p.image;
  img.alt = p.name;

  img.onerror = () => {
    alert("Image not found: " + p.image);
  };

  const price = document.createElement("p");
  price.textContent = "₹ " + p.price;

  griditem.append(title, img, price);
  gridcontainer.appendChild(griditem);
});

document.body.appendChild(gridcontainer);
