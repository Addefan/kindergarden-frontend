import styled from 'styled-components';
import Alert from 'react-bootstrap/Alert';
import Carousel from 'react-bootstrap/Carousel';

export const BannerCarousel = styled(Carousel)`
  .carousel-control-prev,
  .carousel-control-next {
    display: none;
  }

  .carousel-indicators {
    display: none;
  }
`;
export const Banner = styled(Alert)`
  text-align: center;
  padding: 2px;
  font-size: large;
`;
