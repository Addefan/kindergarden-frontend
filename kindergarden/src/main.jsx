import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { AuthContextProvider } from "@/contexts/AuthContext.jsx";
import AxiosWrapper from "@/components/AxiosWrapper.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import { ThemeProvider } from "styled-components";
import BootstrapProvider from "@bootstrap-styled/provider";
import GlobalStyle from "@/assets/globalStyles.js";
import theme from "@/assets/theme.js";
import customTheme from "@/assets/bootstrapTheme.js";
import { BrowserRouter } from "react-router-dom";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BootstrapProvider theme={customTheme}>
    <ThemeProvider theme={theme}>
      <AuthContextProvider>
        <AxiosWrapper>
          <BrowserRouter>
            <GlobalStyle />
            <App />
          </BrowserRouter>
        </AxiosWrapper>
      </AuthContextProvider>
    </ThemeProvider>
  </BootstrapProvider>,
);
