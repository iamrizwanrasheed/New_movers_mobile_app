import styled from "styled-components";

const SignOutTouchableOpacity = styled.TouchableOpacity`
  color: #444;
  text-align: center;
  align-items: center;
  justify-content: center;

  background-color: #4285f4;
  /* width: 100%; */
  height: 48px;
  width: 49%;
  max-width: 170px;
  justify-content: center;
  border-radius: 200px;
  margin-left: 16px;
  /* margin-right: 16px; */
`;

const TextForButtonBlue = styled.Text`
  color: #fff;
  font-size: 16px;
  font-weight: bold;
  elevation: 0;
`;

export { SignOutTouchableOpacity, TextForButtonBlue };
