import React from "react";
import ReactDOM from "react-dom/client";
import App from "./courseworkApp.jsx";
import './coursework/styles/reset.css';
import './coursework/styles/main.css';
import './coursework/styles/components.css';
import './coursework/styles/responsive.css';
import './coursework/styles/admin.css';
import store from './app/store.js';
import { Provider } from 'react-redux';


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store = {store}>
      <App/>
    </Provider>
  </React.StrictMode>
);
