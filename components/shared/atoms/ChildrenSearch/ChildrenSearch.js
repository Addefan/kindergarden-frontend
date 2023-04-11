import React from "react";
import {Search} from "@styled-icons/bootstrap";

const ChildrenSearch = ({ handleChangeSearch }) => (
  <div className="input-group me-2 input-group-search">
    <b className="input-group-text" htmlFor="search">
      <Search width={16} height={16} />
    </b>
    <input id="search" onChange={handleChangeSearch} type="text" className="form-control" placeholder="Поиск по детям" style={{ minWidth: '400px' }} />
  </div>
);

export default ChildrenSearch;