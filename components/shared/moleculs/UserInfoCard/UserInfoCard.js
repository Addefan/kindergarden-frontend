import React from 'react';
import { KidInfoWrapper, StyledImageWrapper, StyledImage, InfoWrapper, KidDate, KidName } from './styled';

const defaultPhotoSrc = `/image/avatar-temporary.svg`;

const UserInfoCard = ({ avatar, fullName }) => (
  <KidInfoWrapper>
    <StyledImageWrapper>
      <StyledImage alt='Avatar' src={avatar || defaultPhotoSrc} />
    </StyledImageWrapper>
    <InfoWrapper>
      <KidName>{fullName || 'Иванов Никита Николаевич'}</KidName>
      <KidDate>Дата рождения: 20.05.2017</KidDate>
    </InfoWrapper>
  </KidInfoWrapper>
)

export default UserInfoCard;