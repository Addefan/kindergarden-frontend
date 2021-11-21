import React from 'react';
import { Vega } from 'react-vega';
import { spec, Title } from './styled';

const VisitGardenChart = ({ data, title }) => (
  <>
    <Title>{title}</Title>
    <Vega
      spec={{
        // title: {
        //   text: title,
        //   fontSize: 18,
        //   subtitlePadding: 10,
        // },
        ...spec(),
        data: { values: data },
      }}
      actions={false}
    />
  </>
  );

export default VisitGardenChart;
