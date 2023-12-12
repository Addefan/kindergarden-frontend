import React from "react";
import { Search } from "@styled-icons/bootstrap";
import { NameContainer } from "../../../pages/groups/styled";

const ChildrenSearch = ({ handleChangeSearch }) => (
  <NameContainer className="input-group me-2 mb-2 input-group-search">
    <b className="input-group-text" htmlFor="search">
      <Search width={16} height={16} />
    </b>
    <input
      id="search"
      onChange={handleChangeSearch}
      type="text"
      className="form-control child-input"
      placeholder="Поиск по детям"
    />
  </NameContainer>
);

export default ChildrenSearch;
