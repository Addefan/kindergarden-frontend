import React, {useContext, useState,} from 'react';
import {Form} from "react-bootstrap";
import { Typeahead, } from 'react-bootstrap-typeahead';
import { MultiplyInputStyle } from "./styled";
import {apiUrl} from "../../../hooks/utils";
import AuthContext from "../../../contexts/auth-context";

export const ReasonsForSkipping = ({ childId, selectedMonth, absenceData }) => {
  const [selected, setSelected] = useState(absenceData);
  const { getToken } = useContext(AuthContext);

  const reasons = ['по болезни', 'в отпуске', 'по иным причинам',];

  const onReasonsChange = (r) => {
      setSelected(r)
      const reasonsData = r.join(',')

      fetch(
          `${apiUrl}/groupAbsence/`,
          {
              method: "POST",
              headers: {
                    'Content-Type': 'application/json',
                    'accept': 'application/json',
                    'Authorization': `Token ${getToken()}`,
              },
              body: JSON.stringify({ child: childId, date: selectedMonth, reasons: reasonsData })
          }
      )
  }

  return (
      <Form.Group className="mt-3">
          <MultiplyInputStyle>
              <Typeahead
                  id={childId}
                  labelKey={`name${childId}`}
                  multiple
                  onChange={(selected1 => onReasonsChange(selected1))}
                  options={reasons}
                  placeholder="Причина пропуска"
                  size="sm"
                  selected={selected}
              />
          </MultiplyInputStyle>

      </Form.Group>


  )
}