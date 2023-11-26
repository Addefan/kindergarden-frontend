import React from "react";
import Form from 'react-bootstrap/Form';
import Legend from "./Legend";


const EventsFilter = ({filter, setFilter}) => {
    return (
        <div className="ms-3 d-flex">
            <Form.Select value={filter} onChange={e => setFilter(e.target.value)}>
                <option value="all">Все</option>
                <option value="consultation">Консультации</option>
                <option value="diagnostic">Диагностики</option>
            </Form.Select>
            <Legend consultationsColor={'#115590'} diagnosticsColor={'#965EBC'}></Legend>
        </div>

    )
}
export default EventsFilter