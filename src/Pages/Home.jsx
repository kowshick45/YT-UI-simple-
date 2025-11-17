import videos from "../data/videos";
import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-container">
      <h2 className="shorts-title">Shorts</h2>
      <div className="shorts-container">
        {[1,2,3,4,5,6,7].map((n)=>(
          <div className="short-card" key={n}><img src={`https://picsum.photos/200/350?random=${n}`} alt="short" /></div>
        ))}
      </div>

      <div className="video-grid">
        {videos.map((v) => (
          <div className="video-card" key={v.id}>
            <Link to={`/watch/${v.id}`}>
              <img className="thumbnail" src={v.thumbnail} alt={v.title} />
            </Link>

            <div className="video-info">
              <img src={`https://i.pravatar.cc/100?img=${(v.id.split('_')[0])}`} className="channel-pic" alt="ch" />
              <div>
                <h3 className="video-title">{v.title}</h3>
                <p className="video-meta">Study • {v.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
