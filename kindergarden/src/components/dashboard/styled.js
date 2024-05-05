import styled from "styled-components";
import theme from "@/assets/theme.js";

export const Wrapper = styled.span`
  display: flex;
  flex-wrap: wrap;
`;

export const spec = () => ({
  $schema: "https://vega.github.io/schema/vega-lite/v5.1.1.json",
  width: 450,
  height: 320,
  layer: [
    {
      mark: {
        type: "line",
        point: {
          color: theme.colors.blue,
          size: 85,
        },
        size: 2,
        color: theme.colors.blue,
        opacity: 1,
      },
      encoding: {
        x: {
          field: "date",
          sort: null,
          axis: {
            gridDash: [5, 5],
            grid: true,
            ticks: false,
            title: false,
            labelAngle: 0,
            labelColor: theme.colors.blue,
            labelFontSize: 14,
            labelFont: "Proxima Nova",
            labelPadding: 15,
            domainColor: theme.colors.blue,
          },
        },
        y: {
          field: "value",
          type: "quantitative",
          axis: {
            gridDash: [5, 5],
            tickCount: 5,
            ticks: false,
            title: false,
            labelColor: theme.colors.blue,
            labelFontSize: 14,
            labelFont: "Proxima Nova",
            labelPadding: 10,
            domainColor: theme.colors.blue,
          },
        },
        color: {
          field: "group",
          type: "nominal",
          legend: {
            labelFontSize: 14,
            title: "Группы",
            titleFontSize: 14,
          },
          scale: {
            range: [theme.colors.lightBlue, theme.colors.gray, theme.colors.yellowF5],
          },
        },
      },
    },
  ],
  config: {
    view: {
      strokeDash: [5, 5],
      stroke: theme.colors.blue,
    },
  },
});

export const ChartWrapper = styled.div`
  display: inline-block;
  margin: 1rem;
`;

export const BarChartWrapper = styled.div`
  width: 38rem;
  min-width: 40%;
`;

export const Title = styled.h3`
  font-weight: bold;
  margin: 1rem 0;
`;

export const FlexDiv = styled.div`
  display: flex;
  column-gap: 10rem;
  row-gap: 4rem;
  flex-wrap: wrap;
  justify-content: ${({ justifyContent }) => justifyContent || "flex-start"};
`;
