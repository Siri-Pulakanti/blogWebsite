import { useSelector } from "react-redux";
import Blogs from "./components/Blogs";
import HomePage from "./components/HomePage";
import Navbar from "./components/navbar";
import { selectSignedIn } from "./features/userSlice";

import "./styling/App.css";

const App = () => {
  const isSignedIn = useSelector(selectSignedIn);

  return (
    <div className="app">
      <Navbar />
      <HomePage />
      {isSignedIn && <Blogs />}
    </div>
  );
};

export default App;
