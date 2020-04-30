import styled from "styled-components";

const ContentModal = styled.View`
  width: 100%;
  height: 100%;
  background-color: transparent;
  position: relative;
  /* flex-direction: column; */
  align-items: center;
  align-content: center;
  justify-content: center;
  /* flex-wrap: wrap; */
`;

const BackgroundModal = styled.TouchableOpacity`
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.2);
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 8px;
  position: absolute;
`;

const ChildModal = styled.View`
  width: 70%;
  height: ${props => (props.screenHeight <= 650 ? "60%" : "51%")};
  padding: 25px;
  background-color: #fff;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 8px;
`;

const ModalTitle = styled.Text`
  color: #333;
  font-size: 20px;
  font-weight: bold;
  align-self: flex-start;
`;

const ButtonCancel = styled.TouchableHighlight`
  background-color: #eeeeee;
  width: 100%;
  height: 50px;
  border-radius: 50px;
  align-items: center;
  justify-content: center;
  margin-right: 5px;
`;

const TextCancel = styled.Text`
  color: #444;
  font-size: 16px;
  font-weight: bold;
`;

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

export {
  BackgroundModal,
  ContentModal,
  ChildModal,
  ModalTitle,
  ButtonCancel,
  TextCancel,
  ContentProfile,
  ContentImage,
  ContentNames,
  Image,
  Name,
  Role
};
