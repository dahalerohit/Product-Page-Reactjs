import React from "react";
import Productpage from "./pages/Products";
import styles from "./App.module.css";

const App = () => {
  return (
    <div className={styles['app-root']}>
      <div className={styles['page-container']}>
        <Productpage />
      </div>
    </div>
  );
};
export default App;