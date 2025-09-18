import React, { useState, useEffect } from "react";
import backgroundImage from "../assets/pageBackground.jpeg";
import headerBackground from "../assets/computerBackground.jpeg";
import Navbar from "./navbar";

const Compare = ({ setStep }) => {
  const [compareType, setCompareType] = useState("hardware");
  const [items, setItems] = useState([]);
  const [firstItemId, setFirstItemId] = useState(null);
  const [secondItemId, setSecondItemId] = useState(null);

  // Fetch items from backend based on compareType
  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await fetch(`http://localhost:8080/api/timeline/${compareType}`);
        const data = await response.json();
        setItems(data);
      } catch (error) {
        console.error("Error fetching comparison items:", error);
      }
    };

    fetchItems();
  }, [compareType]);

  const firstItem = items.find((item) => item.localId === Number(firstItemId));
  const secondItem = items.find((item) => item.localId === Number(secondItemId));

  return (
    <div className="min-h-screen" style={{ backgroundImage: `url(${backgroundImage})` }}>
      <div className="h-full">
        <Navbar setStep={setStep} />

        <h1
          className="mx-auto font-bold py-[50px] text-center text-white text-5xl"
          style={{ backgroundImage: `url(${headerBackground})` }}
        >
          Compare Specs
        </h1>

        {/* Selection Controls */}
        <div className="flex justify-center mt-6 space-x-4">
          <select
            onChange={(e) => {
              setCompareType(e.target.value);
              setFirstItemId(null); // reset selection
              setSecondItemId(null);
            }}
            className="bg-white border border-gray-300 rounded px-4 py-2"
            value={compareType}
          >
            <option value="hardware">Hardware</option>
            <option value="software">Software</option>
          </select>

          <select
            onChange={(e) => setFirstItemId(e.target.value)}
            className="bg-white border border-gray-300 rounded px-4 py-2"
            value={firstItemId || ""}
          >
            <option value="" disabled>
              Select First Item
            </option>
            {items.map((item) => (
              <option key={item.localId} value={item.localId}>
                {item.name}
              </option>
            ))}
          </select>

          <select
            onChange={(e) => setSecondItemId(e.target.value)}
            className="bg-white border border-gray-300 rounded px-4 py-2"
            value={secondItemId || ""}
          >
            <option value="" disabled>
              Select Second Item
            </option>
            {items.map((item) => (
              <option key={item.localId} value={item.localId}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        {/* Comparison Display */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {[firstItem, secondItem].map((item, index) =>
            item ? (
              <div
                key={item.localId}
                className="border-5 border-solid border-slate-100 bg-slate-50 rounded shadow p-4 flex flex-col items-center text-center"
              >
                <img
                  src={item.picture}
                  alt={item.name}
                  className="h-64 object-cover mb-4"
                />
                <h2 className="text-xl font-bold mb-2">{item.name}</h2>
                <p className="text-gray-600 mb-1">{item.year}</p>
                <p className="text-gray-700">{item.description}</p>
              </div>
            ) : (
              <div
                key={index}
                className="bg-white rounded shadow p-4 flex items-center justify-center h-96 text-gray-500"
              >
                Select a {compareType} item to compare
              </div>
            )
          )}
        </div>

        {/* Footer */}
        <footer className="text-body-secondary py-5 text-center">
          <p>© 2025 Dylan and Jackson</p>
        </footer>
      </div>
    </div>
  );
};

export default Compare;
