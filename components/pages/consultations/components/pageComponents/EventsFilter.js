import React from "react";
import Form from 'react-bootstrap/Form';
import Legend from "./Legend";
import theme from "../../../../../public/styles/theme";


const EventsFilter = ({filter, setFilter}) => {
    return (
        <div className="ms-3 d-flex">
            <Form.Select value={filter} onChange={e => setFilter(e.target.value)}>
                <option value="all">Все</option>
                <option value="consultation">Консультации</option>
                <option value="diagnostic">Диагностики</option>
            </Form.Select>
            <Legend consultationsColor={theme.colors.darkBlue} diagnosticsColor={theme.colors.color1}></Legend>
        </div>

    )
}
export default EventsFilter