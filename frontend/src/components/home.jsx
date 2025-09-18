import { useState, useEffect } from "react";
import backgroundImage from "../assets/pageBackground.jpeg";
import headerBackground from "../assets/computerBackground.jpeg";
import Navbar from "./navbar";

const Home = ({ setStep }) => {
  const [featuredItem, setFeaturedItem] = useState(null);
  const [featuredType, setFeaturedType] = useState(null); // Track whether it's hardware or software

  useEffect(() => {
    const fetchFeaturedItem = async () => {
      try {
        const [hardwareRes, softwareRes] = await Promise.all([
          fetch("http://localhost:8080/api/timeline/hardware"),
          fetch("http://localhost:8080/api/timeline/software"),
        ]);

        const hardwareData = await hardwareRes.json();
        const softwareData = await softwareRes.json();

        const allItems = [
          ...hardwareData.map((item) => ({ ...item, type: "hardware" })),
          ...softwareData.map((item) => ({ ...item, type: "software" })),
        ];

        const today = new Date().toISOString().split("T")[0]; 
        const seed = today.split("-").join(""); 
        const index = parseInt(seed, 10) % allItems.length;

        setFeaturedItem(allItems[index]);
        setFeaturedType(allItems[index].type);
      } catch (error) {
        console.error("Error fetching featured item:", error);
      }
    };

    fetchFeaturedItem();
  }, []);

  return (
    <div className="min-h-screen" style={{ backgroundImage: `url(${backgroundImage})` }}>
      <div className="h-full">
        {/* Navbar */}
        <Navbar setStep={setStep} />

        {/* Main Content */}
        <h1
          className="mx-auto font-bold py-[50px] text-center text-white text-5xl"
          style={{ backgroundImage: `url(${headerBackground})` }}
        >
          Welcome to the History of Computers Almanac!
        </h1>

        <div className="container mx-auto text-center mt-12">
          <p
            className="lead"
            style={{
              textAlign: "center",
              backgroundColor: "white",
              padding: "15px",
              margin: "50px",
            }}
          >
            This website, created by Dylan Rusch and Jackson Stoppel for their
            Computer Science 3190 class at Iowa State University, aims to
            educate readers about the fascinating history of computing devices.
            Under the{" "}
            <strong>
              <button
                onClick={() => setStep("timeline")}
                className="text-blue-600 hover:underline bg-transparent border-none p-0"
              >
                Timeline
              </button>
            </strong>{" "}
            tab, you can take a scroll through a brief history of advancements
            in the physical world of computing, with the ability to choose between hardware and software advancements.
            Visiting the{" "}
            <strong>
              <button
                onClick={() => setStep("compare")}
                className="text-blue-600 hover:underline bg-transparent border-none p-0"
              >
                Compare Computers
              </button>
            </strong>{" "}
            section of the website provides drop-downs that allow you to compare
            the computers listed on the website and their specs, and the{" "}
            <strong>
              <button
                onClick={() => setStep("about")}
                className="text-blue-600 hover:underline bg-transparent border-none p-0"
              >
                About Us
              </button>
            </strong>{" "}
            tab will inform you about the authors of this website.
          </p>

          <p
            className="mt-5 text-center"
            style={{
              textAlign: "center",
              margin: "50px auto",
              backgroundColor: "white",
              padding: "15px",
              width: "80%",
            }}
          >
            From the <strong>first computer</strong> to the{" "}
            <strong>latest innovations</strong>, we take you on a journey
            through the technological advancements that have shaped our world.
          </p>
        </div>

        {/* Featured Item of the Day */}
        {featuredItem && (
          <div className="mt-10 max-w-3xl mx-auto bg-white rounded-lg shadow-lg p-6 text-center">
            <h2 className="text-2xl font-bold mb-4">Featured Item of the Day</h2>
            <img
              src={featuredItem.picture}
              alt={featuredItem.name}
              className="h-64 mx-auto object-cover mb-4 rounded"
            />
            <h3 className="text-xl font-semibold">{featuredItem.name}</h3>
            <p className="text-gray-600 mb-2">{featuredItem.year}</p>
            <p className="text-gray-700">{featuredItem.description}</p>
          </div>
        )}

        {/* Footer */}
        <footer className="text-body-secondary py-5 text-center">
          <p>© 2025 Dylan and Jackson</p>
        </footer>
      </div>
    </div>
  );
};

export default Home;
