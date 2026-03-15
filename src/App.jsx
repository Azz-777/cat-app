import { useState, useEffect } from "react";
import CatCard from "../components/CatCard.jsx";
import CatList from "../components/CatList.jsx";
import "./App.css";
export default function App() {

  const [cat, setCat] = useState(null);
  const [likedCats, setLikedCats] = useState([]);
  const [dislikedCats, setDislikedCats] = useState([]);

  const getCat = async () => {
    const res = await fetch("https://api.thecatapi.com/v1/images/search");
    const data = await res.json();
    setCat(data[0]);
  };

  useEffect(() => {
    getCat();
  }, []);

  const likeCat = () => {
    if (!cat) return;

    const exists = likedCats.find(c => c.id === cat.id);

    if (exists) {
      setLikedCats(likedCats.filter(c => c.id !== cat.id));
    } else {
      setLikedCats([...likedCats, cat]);
      setDislikedCats(dislikedCats.filter(c => c.id !== cat.id));
    }
  };

  const dislikeCat = () => {
    if (!cat) return;

    const exists = dislikedCats.find(c => c.id === cat.id);

    if (exists) {
      setDislikedCats(dislikedCats.filter(c => c.id !== cat.id));
    } else {
      setDislikedCats([...dislikedCats, cat]);
      setLikedCats(likedCats.filter(c => c.id !== cat.id));
    }
  };

  return (
    <div className="app">

      <h1>CAT APP</h1>

      <CatCard
        cat={cat}
        likeCat={likeCat}
        dislikeCat={dislikeCat}
        nextCat={getCat}
      />

      <CatList title="Liked Cats" cats={likedCats} />

      <CatList title="Disliked Cats" cats={dislikedCats} />

    </div>
  );
}