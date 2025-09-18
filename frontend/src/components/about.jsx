import React, { useState } from "react";
import data from "../data/about.json";
import backgroundImage from "../assets/pageBackground.jpeg";
import headerBackground from "../assets/computerBackground.jpeg";
import Navbar from "./navbar";

const About = ({ setStep }) => {
  const teamData = data.aboutUs;

  return (
    <div className="" style={{ backgroundImage: `url(${backgroundImage})` }}>
      {/* Navbar */}
      <Navbar setStep={setStep} />

      {/* Page Title */}
      <h1
        className="mx-auto font-bold py-[50px] text-center text-white text-5xl"
        style={{ backgroundImage: `url(${headerBackground})` }}
      >
        About Us
      </h1>

      {/* Team Cards */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 px-4 pb-10 pt-10">
        {teamData.length === 0 ? (
          <p className="text-center text-gray-600 col-span-2">
            Loading team info...
          </p>
        ) : (
          teamData.map((item, index) => (
            <div
              key={index}
              className="rounded overflow-hidden shadow-xl border-5 border-solid border-slate-100 bg-slate-50"
            >
              <img
                className="w-full h-80 object-cover"
                src={item.picture}
                alt={`Portrait of ${item.name}`}
              />
              <div className="px-6 py-4">
                <h2 className="font-bold text-xl mb-2">{item.name}</h2>
                <p className="text-gray-700 text-sm mb-4">{item.description}</p>
                <div className="flex justify-end">
                  <button
                    onClick={() =>
                      (window.location.href = `mailto:${item.email}`)
                    }
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 font-semibold rounded"
                  >
                    Contact
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      {/* Footer */}
      <footer className="text-body-secondary py-5 text-center">
        <p>© 2025 Dylan and Jackson</p>
      </footer>
    </div>
  );
};

export default About;
