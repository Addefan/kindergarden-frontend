import Form from "react-bootstrap/Form";
import Legend from "@/components/consultations/Legend.jsx";
import theme from "@/assets/theme.js";

const EventsFilter = ({ filter, setFilter }) => (
  <div className="ms-3 d-flex">
    <Form.Select value={filter} onChange={(e) => setFilter(e.target.value)}>
      <option value="all">Все</option>
      <option value="consultation">Консультации</option>
      <option value="diagnostic">Диагностики</option>
    </Form.Select>
    <Legend consultationsColor={theme.colors.darkBlue} diagnosticsColor={theme.colors.color1} />
  </div>
);

export default EventsFilter;
