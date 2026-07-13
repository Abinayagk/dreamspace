import "../styles/home.css";
import { Lightbulb, Palette, Users } from "lucide-react";

function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-content">

          <div className="hero-text">
            <h1>Turn Your Dreams Into Reality</h1>

            <p>
              DreamSpace helps students, creators, and entrepreneurs
              transform ideas into successful projects.
            </p>

            <button className="hero-btn">Get Started</button>
          </div>

          <div className="hero-image">
            🌙
          </div>

        </div>
      </section>

      
    </>
  );
}

export default Home;