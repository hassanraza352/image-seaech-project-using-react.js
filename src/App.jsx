import {useState} from "react";
import "./App.css";

function App() {
  const url =
    'https://api.unsplash.com/search/photos?client_id=nbr2AFzX32CLrIGyQcdsY2cnDJs_75YXQjGROkn4J4Q';

  const [search, setSearch] = useState("");
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
const [selectedImage, setSelectedImage] = useState(null);
const [currentQuery, setCurrentQuery] = useState("");
   async function searchImages() {

  const query = search;
setCurrentQuery(query);
setPage(1);
  const response = await fetch(`${url}&query=${query}&page=1`);

  if (!response.ok) {
    throw new Error("Network response was not ok");
  };

  const data = await response.json();

  console.log(data);
   setImages(data.results);
     setSearch("");


}
async function loadMoreImages() {
  const nextPage = page + 1;

  const response = await fetch(
    `${url}&query=${currentQuery}&page=${nextPage}`
  );

  const data = await response.json();

  setImages((prevImages) => [...prevImages, ...data.results]);

  setPage(nextPage);
}
function openModal(image) {
  console.log("Image clicked");
  console.log(image);

  setSelectedImage(image);
  setShowModal(true);
}
function closeModal() {
  setShowModal(false);
    setSelectedImage(null);
}
  return (
    <>
    {showModal && (
      <div className="imageModal">

        <div className="modal-content">
<span
  className="closeBtn"
  onClick={closeModal}
>
  &times;
</span>
         <img
  className="modalImage"
  src={selectedImage?.urls.regular}
  alt={selectedImage?.alt_description}
/>

<h2 className="imageTitle">
  {selectedImage?.alt_description || "No Description"}
</h2>

<p className="photographer">
  📸 {selectedImage?.user.name}
</p>

<p className="likes">
  ❤️ {selectedImage?.likes} Likes
</p>
        </div>
      </div>)}

      <h1 className="heading">Image Search</h1>

     <input
  className="searchInput"
  type="text"
  placeholder="Search images..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>

      <button className="searchBtn" onClick={searchImages}>
        Search
      </button>

     <div className="images-container">
  {images.map((image) => (
    <div className="image-card" key={image.id}>
     <img
  src={image.urls.small}
  alt={image.alt_description || "Image"}
  onClick={() => openModal(image)}
/>

      <p>{image.alt_description || "Image"}</p>
    </div>
  ))}
</div>

  {images.length > 0 && (
  <button
    className="loadMoreBtn"
    onClick={loadMoreImages}
  >
    Load More
  </button>
)}
    </>
  );
}

export default App;