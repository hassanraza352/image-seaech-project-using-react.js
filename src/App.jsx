import {useState} from "react";
import "./App.css";

function App() {
  const url =
    'https://api.unsplash.com/search/photos?client_id=nbr2AFzX32CLrIGyQcdsY2cnDJs_75YXQjGROkn4J4Q';

  const [search, setSearch] = useState("");
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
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

console.log(data);
}
  return (
    <>
      <div className="imageModal">
        <div className="modal-content">
          <span className="closeBtn">&times;</span>

          <img className="modalImage" alt="" />

          <h2 className="imageTitle"></h2>

          <p className="photographer"></p>

          <p className="likes"></p>
        </div>
      </div>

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
      />

      <p>{image.alt_description || "Image"}</p>
    </div>
  ))}
</div>

      <button
  className="loadMoreBtn"
  onClick={loadMoreImages}
    >
  Load More
</button>
    </>
  );
}

export default App;