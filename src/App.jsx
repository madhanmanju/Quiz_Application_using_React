import React from "react";
import Router from "./MainComponent/Router";
import Context from "./Context";

const App = () => {
  return (
    <Context>
      <Router />
    </Context>
  );
};

export default App;
