import React from "react";
import styled from "styled-components";
import { useMediaQuery } from "./useMediaQuery"; 

const StyledContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: ${({ isMobile }) => (isMobile ? "300px" : "500px")};
  width: 100%;
  padding: 0px;
  margin: 5px auto;
  background: ${({ bgImage }) => `url(${bgImage}) center / cover no-repeat`};
  font-family: sans-serif;
  font-size: ${({ fontSize }) => fontSize};
  text-align: center;
  color: ${({ dark }) => (dark ? "#fff" : "#000")};
  ${({ dark }) =>
    dark &&
    `
      background-color: rgba(0, 0, 0, 0.6);
      backdrop-filter: blur(2px);
    `}
`;

const Overlay = styled(StyledContainer)`
  border-image: fill 0 linear-gradient(#0003, #000);
`;

export default function Header({desc, bgImage, dark = false }) {
  const isTablet = useMediaQuery("(max-width: 768px)");
  const isMobile = useMediaQuery("(max-width: 480px)");

  let fontSize = "2rem";
  if (isTablet) fontSize = "1.5rem";
  if (isMobile) fontSize = "1.2rem";

  return (
    <Overlay bgImage={bgImage} dark={dark} fontSize={fontSize} isMobile={isMobile}>
      <h1>{desc}</h1>
    </Overlay>
  );
}



