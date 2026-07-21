import React, { useEffect, useState } from "react";
import gsap from "gsap";
import ParallaxTilt from "react-parallax-tilt";

const PrintifySection = () => {
  const [latestProducts, setLatestProducts] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/products");
        const result = await response.json();
        console.log(result);

        if (Array.isArray(result.data.data)) {
          setLatestProducts(result.data.data.slice(0, 6));
          setBestSellers(result.data.data.slice(6, 12));
        } else {
          console.error("Products data is not in the expected format!", result);
          setError("Products data is not in the expected format.");
        }
      } catch (error) {
        console.error("Error fetching products:", error);
        setError("Failed to fetch products.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    const tl = gsap.timeline({ repeat: -1, yoyo: true });

    tl.to(".animated-span", {
      color: "#6366f1", // indigo
      duration: 2,
      stagger: 1,
    })
      .to(".animated-span", {
        color: "#ec4899", // pink
        duration: 2,
        stagger: 1,
      })
      .to(".animated-span", {
        color: "#22d3ee", // cyan
        duration: 2,
        stagger: 1,
      });

    gsap.to(".orb", {
      y: 20,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      duration: 3,
      stagger: {
        each: 0.5,
        from: "random",
      },
    });

    gsap.to(".star", {
      opacity: 0.2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      duration: 2,
      stagger: {
        each: 0.3,
        from: "center",
      },
    });
  }, []);

  const moreLink = "https://nqbyg.printify.me/category/all/1";

  return (
    <section className="relative py-12 bg-violet-50 overflow-hidden">
      {/* Moving orbs and stars background */}
      <div className="absolute inset-0 z-0">
        {/* Orbs */}
        {[...Array(5)].map((_, index) => (
          <div
            key={index}
            className="orb absolute bg-purple-300 rounded-full opacity-20 blur-2xl"
            style={{
              width: `${80 + index * 20}px`,
              height: `${80 + index * 20}px`,
              top: `${index * 150}px`,
              left: `${index * 120}px`,
            }}
          />
        ))}

        {/* Stars */}
        {[...Array(20)].map((_, index) => (
          <div
            key={index}
            className="star absolute bg-white rounded-full w-1 h-1 opacity-50"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Latest Products */}
      <div className="container mx-auto px-4 mb-16 relative z-10">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-primary">
            <span className="animated-span">Latest Products</span>
          </h2>
          <a
            href={moreLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 rounded-full bg-blue-500 hover:bg-blue-600 text-white font-semibold shadow-md hover:scale-105 transition"
          >
            More ➔
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {loading && <p>Loading...</p>}
          {error && <p style={{ color: "red" }}>{error}</p>}
          {!loading && !error && latestProducts.length === 0 && (
            <p>No products found.</p>
          )}
          {!loading &&
            !error &&
            latestProducts.map((product) => (
              <ParallaxTilt
                key={product.id}
                tiltMaxAngleX={10}
                tiltMaxAngleY={10}
                perspective={500}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition p-4 flex flex-col cursor-pointer"
              >
                <img
                  src={product.images?.[0]?.src}
                  alt={product.title}
                  className="w-full h-48 object-contain mb-4"
                />
                <h3 className="text-lg font-semibold mb-2">{product.title}</h3>
                <p className="text-gray-500 text-sm flex-grow">
                  {product.description?.substring(0, 50)}...
                </p>
                <p className="text-primary font-bold mt-2">
                  {product.variants?.[0]?.price
                    ? `$${(product.variants[0].price / 100).toFixed(2)}`
                    : "N/A"}
                </p>
              </ParallaxTilt>
            ))}
        </div>
      </div>

      {/* Best Sellers */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-primary">
            <span className="animated-span">Best Sellers</span>
          </h2>
          <a
            href={moreLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 rounded-full bg-blue-500 hover:bg-blue-600 text-white font-semibold shadow-md hover:scale-105 transition"
          >
            More ➔
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {loading && <p>Loading...</p>}
          {error && <p style={{ color: "red" }}>{error}</p>}
          {!loading && !error && bestSellers.length === 0 && (
            <p>No products found.</p>
          )}
          {!loading &&
            !error &&
            bestSellers.map((product) => (
              <ParallaxTilt
                key={product.id}
                tiltMaxAngleX={10}
                tiltMaxAngleY={10}
                perspective={500}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition p-4 flex flex-col cursor-pointer"
              >
                <img
                  src={product.images?.[0]?.src}
                  alt={product.title}
                  className="w-full h-48 object-contain mb-4"
                />
                <h3 className="text-lg font-semibold mb-2">{product.title}</h3>
                <p className="text-gray-500 text-sm flex-grow">
                  {product.description?.substring(0, 50)}...
                </p>
                <p className="text-primary font-bold mt-2">
                  {product.variants?.[0]?.price
                    ? `$${(product.variants[0].price / 100).toFixed(2)}`
                    : "N/A"}
                </p>
              </ParallaxTilt>
            ))}
        </div>
      </div>
    </section>
  );
};

export default PrintifySection;
