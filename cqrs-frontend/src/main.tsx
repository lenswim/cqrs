import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import App from "./App";
import { AuthProvider } from "./contexts/AuthContext";
import "./styles/globals.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
    <ChakraProvider value={defaultSystem}>
        <BrowserRouter>
            <AuthProvider>
                <App />
            </AuthProvider>
        </BrowserRouter>
    </ChakraProvider>
);
