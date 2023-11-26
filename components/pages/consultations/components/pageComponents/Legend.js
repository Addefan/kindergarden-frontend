import React from "react";

const Legend = ({consultationsColor, diagnosticsColor}) => {
    return(
        <div className="ms-3 d-flex align-items-center">
            <div style={{ width: '20px', height: '20px', backgroundColor: consultationsColor, marginRight: '5px', borderRadius: '6px' }}></div>
            <span>Консультации</span>
            <div style={{ width: '20px', height: '20px', backgroundColor: diagnosticsColor, marginLeft: '20px', marginRight: '5px', borderRadius: '6px' }}></div>
            <span>Диагностики</span>
        </div>
    )
}
export default Legend