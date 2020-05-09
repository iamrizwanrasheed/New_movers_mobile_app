import styled from "styled-components";

const ContentProfile = styled.TouchableOpacity`
  width: 100%;
  height: 50px;
  padding: 5px;
  margin-top: 4px;
  background-color: #fff;
  flex-direction: row;
  justify-content: center;
  align-items: center;
`;

const ContentImage = styled.View`
  flex: 1;
`;
const ContentNames = styled.View`
  flex: 3;
`;

const Image = styled.Image`
  width: 40px;
  height: 40px;
  border-radius: 20px;
`;

const Name = styled.Text`
  color: #444;
  font-size: 16px;
  font-weight: bold;
`;
const Role = styled.Text`
  color: #666;
  font-size: 12px;
  line-height: 12px;
  font-weight: bold;
  text-transform: uppercase;
`;

export { ContentProfile, ContentImage, ContentNames, Image, Name, Role };
