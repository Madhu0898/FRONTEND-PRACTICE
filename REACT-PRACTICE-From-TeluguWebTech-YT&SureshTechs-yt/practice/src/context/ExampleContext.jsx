import React, { createContext, useContext, useState } from "react";

// useContext Hook

// CreateContext
// Provider Function
// Custom Component
// Custom Hook

const Giftcontext = createContext();

export const GiftProvider = ({ children }) => {
  const [surprise, setSurprise] = useState({
    game: "Cricket",
    captain: "Dhoni",
  });

  return (
    <Giftcontext.Provider value={{ surprise, setSurprise }}>
      {children}
    </Giftcontext.Provider>
  );
};

export const useData = () => useContext(Giftcontext);
