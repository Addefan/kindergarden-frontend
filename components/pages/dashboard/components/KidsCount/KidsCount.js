import React from "react";
import {
  KidsTitle,
  KidsWrapper,
  KidsNumber,
  Wrapper,
  KidsIcon,
  PillIcon,
  PlayingChildrenIcon,
  ChildrenIcon,
} from "./styled";

export const KidsCount = ({ groups }) => {
  let allChildren = [];

  groups?.forEach(({ child_set }) => {
    allChildren = [...allChildren, ...child_set];
  });

  const data = [
    {
      count: groups.length,
      name: "Групп",
      icon: <KidsIcon />,
    },
    {
      count: allChildren.length,
      name: "Воспитанников",
      icon: <ChildrenIcon />,
    },
    {
      count: 2,
      name: "Болеют",
      icon: <PillIcon />,
    },
    {
      count: 48,
      name: "Присутствуют",
      icon: <PlayingChildrenIcon />,
    },
  ];

  return (
    <Wrapper>
      {data.map(({ count, name, icon }) => (
        <KidsWrapper key={name}>
          {icon}
          <KidsNumber> {count} </KidsNumber>
          <KidsTitle> {name} </KidsTitle>
        </KidsWrapper>
      ))}
    </Wrapper>
  );
};

export default KidsCount;
