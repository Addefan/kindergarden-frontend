import theme from '../../../../../public/styles/theme';
import styled from 'styled-components';

export const spec = () => ({
  $schema: 'https://vega.github.io/schema/vega-lite/v5.1.1.json',
  width: 230,
  height: 230,

  mark: "arc",
  encoding: {
    theta: {"field": "value", "type": "quantitative"},
    color: {
      field: "category", "type": "nominal",
      legend: {
        labelFontSize: 14,
        orient: "none",
        title: null,
        legendX: 270,
        legendY: 80
      },
      axis: {
        title: false,
        ticks: false,
        labels: false,
      },
      scale: {
        range: [theme.colors.blue, theme.colors.red]
      },
    }
  }
});

export const Title = styled.div`
  font-size: 1rem;
  padding: 1rem;
  font-weight: bold;  
`