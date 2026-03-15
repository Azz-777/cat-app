export default function CatList({ title, cats }) {

  return (
    <div className="cat-list">

      <h2>{title}</h2>

      <div className="images">

        {cats.map(cat => (
          <img
            key={cat.id}
            src={cat.url}
            alt="cat"
            width="120"
          />
        ))}

      </div>

    </div>
  );
}