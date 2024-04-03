import { makeTheme } from "bootstrap-styled";
import theme from "./theme.js";

const customTheme = makeTheme({
  $primary: theme.colors.blue,
});

export default customTheme;
