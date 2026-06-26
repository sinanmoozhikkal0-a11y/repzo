// Products.jsx

import "./Products.css";
import useReveal from "../../hooks/useReveal";

const gymCards = [
  {
    id: 1,
    category: "SUPPLEMENTS",
    title: "Whey Protein",
    desc: "Premium protein for muscle recovery and lean muscle growth.",
    btn: "Explore Now",
    image:
      "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 2,
    category: "APPAREL",
    title: "Gym Apparel",
    desc: "High-performance training wear designed for athletes.",
    btn: "Explore Now",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 3,
    category: "VITAMINS",
    title: "Omega Vitamins",
    desc: "Essential nutrients for energy, recovery and wellness.",
    btn: "Explore Now",
    image:
      "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 4,
    category: "EQUIPMENT",
    title: "Workout Gear",
    desc: "Professional gym equipment built for powerful workouts.",
    btn: "Explore Now",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop",
  },
];

function Products() {
  const [sectionRef, isVisible] = useReveal(0.08);
  return (
    <section
      className={`gym-section ${isVisible ? 'is-visible' : ''}`}
      ref={sectionRef}
    >

      {/* CONTAINER */}

      <div className="gym-container">

        {/* TOP */}

        <div className="gym-top">

          <div>

            <span className="gym-mini-title">
              FEATURED PRODUCTS
            </span>

            <h2 className="gym-heading">
              Premium Fitness Collection
            </h2>

          </div>

          <button className="gym-btn">
            View All
          </button>

        </div>

        {/* GRID */}

        <div className="gym-grid">

          {gymCards.map((card) => (

            <div
              className="gym-card"
              key={card.id}
              style={{
                backgroundImage: `url(${card.image})`,
              }}
            >

              {/* OVERLAY */}

              <div className="overlay"></div>

              {/* CONTENT */}

              <div className="gym-content">

                <div className="title-box">

                  <span>
                    {card.category}
                  </span>

                  <h2>
                    {card.title}
                  </h2>

                </div>

                <div className="hidden-box">

                  <p>
                    {card.desc}
                  </p>

                  <button>
                    {card.btn}
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Products;