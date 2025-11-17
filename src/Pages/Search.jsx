import { useParams } from "react-router-dom";
import videos from "../data/videos";
import { Link } from "react-router-dom";
import "./Search.css";

export default function Search() {
  const { query } = useParams();
  const results = videos.filter((v) =>
    v.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="search-container">
      {results.map((v) => (
        <Link to={`/watch/${v.id}`} className="search-card" key={v.id}>
          <img src={v.thumbnail} className="search-thumb" alt={v.title} />
          <div>
            <h3>{v.title}</h3>
            <p className="meta2">Study • {v.description}</p>
            <p className="des2">Quick study video</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
