import React from 'react';
import { KidInfoWrapper, StyledImageWrapper, StyledImage, InfoWrapper, KidDate, KidName } from './styled';

const defaultPhotoSrc = `/image/avatar-temporary.svg`;

const KidInfoCard = () => (
  <KidInfoWrapper>
    <StyledImageWrapper>
      <StyledImage alt='Avatar' src={defaultPhotoSrc} />
    </StyledImageWrapper>
    <InfoWrapper>
      <KidName>Иванов Никита Николаевич</KidName>
      <KidDate>Дата рождения: 20.0  5.2017</KidDate>
    </InfoWrapper>
  </KidInfoWrapper>
)

export default KidInfoCard;