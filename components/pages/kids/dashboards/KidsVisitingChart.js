import React from 'react';
import { Vega } from 'react-vega';
import { spec, ChartWrapper  } from './styled';

const KidsVisitingChart = ({ data, title }) => (
  <ChartWrapper>
    <Vega
      spec={{
        ...spec(),
        title: {
          text: title,
          fontSize: 16,
        },
        data: { values: data },
      }}
      actions={false}
    />
  </ChartWrapper>
);

export default KidsVisitingChart;