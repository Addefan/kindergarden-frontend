import GridContainer from "@/components/main/GridContainer.jsx";
import { cards } from "@/components/main/data/cards.js";

const Main = () => {
  return <GridContainer rows={cards} />;
};

export default Main;
