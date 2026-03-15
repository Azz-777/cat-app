export default function CatCard({ cat, likeCat, dislikeCat, nextCat }) {

  if (!cat) return <p>Loading...</p>;

  return (
    <div className="cat-card">

      <img
        src={cat.url}
        alt="cat"
        width="300"
      />

      <div className="buttons">

        <button onClick={likeCat}>
          👍 Like
        </button>

        <button onClick={dislikeCat}>
          👎 Dislike
        </button>

        <button onClick={nextCat}>
          ⏭ Next Cat
        </button>

      </div>

    </div>
  );
}