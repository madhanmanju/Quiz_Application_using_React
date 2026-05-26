import React, { createContext, useState } from "react";
import storage from './MainComponent/Storage.json';

export let MyContext = createContext();

const Context = ({ children }) => {
  let [data, setData] = useState(storage);
  let [user, setUser] = useState(null);
  let [index, setIndex] = useState(0);

  return (
    <MyContext.Provider value={[data, setData, index, setIndex, user, setUser]}>
      {children}
    </MyContext.Provider>
  );
};

export default Context;
