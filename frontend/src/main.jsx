import { createRoot } from "react-dom/client";
import App from "./app/App.jsx"; // matches src/app/App.jsx
import "./styles/index.css";     // matches src/styles/index.css

const container = document.getElementById("root");
const root = createRoot(container);

root.render(<App />);
