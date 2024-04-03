import React from "react";
import {
  KidInfoWrapper,
  StyledImageWrapper,
  StyledImage,
  InfoWrapper,
  KidDate,
  KidName,
} from "@/components/shared/user_info_card/styled.js";

const defaultPhotoSrc = `/image/avatar-temporary.svg`;

const UserInfoCard = ({ avatar, fullName, roleName, email }) => (
  <KidInfoWrapper>
    <StyledImageWrapper>
      <StyledImage alt="Avatar" src={avatar || defaultPhotoSrc} />
    </StyledImageWrapper>
    <InfoWrapper>
      <KidName>{fullName || "Иванов Никита Николаевич"}</KidName>
      <KidDate>{roleName}</KidDate>
      {email && <KidDate>{email}</KidDate>}
    </InfoWrapper>
  </KidInfoWrapper>
);

export default UserInfoCard;
