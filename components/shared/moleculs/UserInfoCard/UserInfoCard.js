import React from 'react';
import moment from 'moment';
import { KidInfoWrapper, StyledImageWrapper, StyledImage, InfoWrapper, KidDate, KidName } from './styled';

const defaultPhotoSrc = `/image/avatar-temporary.svg`;

const UserInfoCard = ({ avatar, fullName, birthdate, roleName }) => {
  const dateString = moment(birthdate).format('DD.MM.YYYY');

  return (
    <KidInfoWrapper>
      <StyledImageWrapper>
        <StyledImage alt='Avatar' src={avatar || defaultPhotoSrc} />
      </StyledImageWrapper>
      <InfoWrapper>
        <KidName>{fullName || 'Иванов Никита Николаевич'}</KidName>
        <KidDate>{roleName}</KidDate>
        {birthdate && <KidDate>Дата рождения: {dateString}</KidDate>}
      </InfoWrapper>
    </KidInfoWrapper>
  )
}

export default UserInfoCard;