import React from "react";
import Form from 'react-bootstrap/Form';

const EventsFilter = ({filter, setFilter}) => {
    return (
        <div className="ms-3">
            <Form.Select value={filter} onChange={e => setFilter(e.target.value)}>
                <option value="all">Все</option>
                <option value="consultation">Консультации</option>
                <option value="diagnostic">Диагностики</option>
            </Form.Select>
        </div>
    )
}
export default EventsFilter