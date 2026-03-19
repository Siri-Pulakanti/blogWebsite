import { GoogleOAuthProvider } from "@react-oauth/google"; // 👈 ADD THIS
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import App from "./App";
import store from "./app/store";
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <Provider store={store}>
    <GoogleOAuthProvider clientId="330501648563-a40ec7vctf8vuiu915bhic5hqlhd47rg.apps.googleusercontent.com">
      <App />
    </GoogleOAuthProvider>
  </Provider>,
);
