import React, { useState } from 'react';
import Home from './components/home';
import Timeline from './components/timeline';
import About from './components/about';
import Review from './components/review';
import Compare from './components/comparison';
import LeaveReview from './components/leaveReview';
import Login from './components/login';
import Signup from './components/signUp';
import Account from './components/account';

import reviewData from './data/reviews.json'; 

const App = () => {
  const [step, setStep] = useState("login"); 
  const [selectedItem, setSelectedItem] = useState(null);

  const findItemById = (itemId) => {
    return reviewData.reviews.find((item) => item.itemId === itemId);
  };

  return (
    <div>
      {step === "login" && <Login setStep={setStep} />}
      {step === "signup" && <Signup setStep={setStep} />}
      {step === "home" && <Home setStep={setStep} setSelectedItem={setSelectedItem} findItemById={findItemById} />}
      {step === "timeline" && <Timeline setStep={setStep} setSelectedItem={setSelectedItem} findItemById={findItemById} />}
      {step === "compare" && <Compare setStep={setStep} />}
      {step === "review" && selectedItem && <Review item={selectedItem} setStep={setStep} />}
      {step === "about" && <About setStep={setStep} />}
      {step === "leaveReview" && <LeaveReview item={selectedItem} setStep={setStep} />}
      {step === "account" && <Account setStep={setStep} />}

    </div>
  );
};

export default App;