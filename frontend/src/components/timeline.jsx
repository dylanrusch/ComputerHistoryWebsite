import React, { useEffect, useState } from "react";
import backgroundImage from "../assets/pageBackground.jpeg";
import headerBackground from "../assets/computerBackground.jpeg"
import Navbar from "./navbar"

const Timeline = ({ setStep, setSelectedItem }) => {
  const [timelineType, setTimelineType] = useState("hardware");
  const [showDropdown, setShowDropdown] = useState(false);

  // Get data from MongoDB
  const [items, setItems] = useState([]);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await fetch(`http://localhost:8080/api/timeline/${timelineType}`);
        const data = await response.json();
        setItems(data);
      } catch (error) {
        console.error("Error fetching timeline items:", error);
      }
    };

    fetchItems();
  }, [timelineType]);

  // Timeline Scaling
  useEffect(() => {
    const handleScroll = () => {
      const centerYVal = window.innerHeight / 2;
      document.querySelectorAll(".timeline-item").forEach((item) => {
        const boundingRect = item.getBoundingClientRect();
        const itemCenterVal = boundingRect.top + boundingRect.height / 2;
        const maxDistance = window.innerHeight;
        const distance = Math.abs(centerYVal - itemCenterVal);
        const scale = 1 - Math.min(distance / maxDistance, 0.5);
        item.style.transform = `scale(${scale})`;
        item.style.transition = "transform ease-in-out";
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  })

  return (
    <div className="" style={{backgroundImage:`url(${backgroundImage})`}}>
      <div className="h-full">
                  <Navbar setStep={setStep} />
        
        <h1 className = "mx-auto font-bold py-[50px] text-center text-white text-5xl"
        style = {{backgroundImage: `url(${headerBackground})`}}
        >History of Computers Timeline</h1>
        {/* Dropdown button*/}
        <div className = "flex justify-end">
          <button
            id="dropdownDefaultButton"
            data-dropdown-toggle="dropdown"
            onClick={() => setShowDropdown((prev) => !prev)}
            className="bg-blue-500 hover:bg-blue-600 text-white p-3 mt-8 mr-8 font-bold rounded-sm"
          >
            Timeline Type
          </button>
        </div>
        {showDropdown && (
          <div id="dropdown">
            <ul className="absolute right-0 w-31 mr-9 text-center">
              <li className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 font-bold rounded-sm mt-1">
                <button
                  onClick={() => {
                    setTimelineType("hardware");
                    setShowDropdown(false);
                  }}
                >
                  Hardware
                </button>
              </li>
              <li className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 font-bold rounded-sm mt-1">
                <button
                  onClick={() => {
                    setTimelineType("software");
                    setShowDropdown(false);
                  }}
                >
                  Software
                </button>
              </li>
            </ul>
          </div>
        )}
        {/* Timeline Items */}
        <div className="px-4 md:px-8">
          <div className="max-w-5xl mx-auto grid grid-cols-1 gap-10 mt-25">
            {items.map((item, index) => (
              <div className="timeline-item rounded overflow-hidden shadow-2xl justify-start flex w-full max-4x1 border-5 border-solid border-slate-100">
                <div className="w-1/3 overflow-hidden bg-white">
                  <img
                    className="w-full h-80 object-cover"
                    src={item.picture}
                    alt={item.name}
                  />
                </div>
                <div className="px-6 py-4 bg-slate-50 w-2/3 flex flex-col">
                  <h2 className="font-bold text-xl mb-2">{item.name}</h2>
                  <h2 className="text-gray-700 mb-2 text-sm">{item.year}</h2>
                  <p className="text-gray-700 text-base mt-5 mb-2">
                    {item.description}
                  </p>
    
                  {/* Review Button */}
                  <div className="flex justify-end mt-auto">
                    <button
                      onClick={() => {
                        setSelectedItem(item);
                        setStep("review");
                      }}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 font-bold rounded-sm"
                    >
                      Reviews
                    </button>
                  </div>
                </div>
              </div>
            ))}
            <div className = "h-[25vh]" />
          </div>
        </div>
        {/* Footer */}
        <footer className="text-body-secondary py-5 text-center">
          <p>© 2025 Dylan and Jackson</p>
        </footer>
      </div>
    </div>
    
  );
};

export default Timeline;
