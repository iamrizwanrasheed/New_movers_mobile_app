/* eslint-disable no-nested-ternary */
import styled from "styled-components";

const DataContainer = styled.View`
  width: 100%;
`;

const DataSubContainer = styled.View`
  border-bottom-width: 1px;
  border-color: #eee;
  flex: 1;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const DataTopView = styled.View`
  flex: 1;
  flex-direction: row;
  justify-content: center;
  align-items: center;
`;

const HeaderText = styled.Text`
  color: #666;
  font-weight: bold;
  font-size: 12px;
  overflow: hidden;
`;

const ContentModal = styled.View`
  width: 100%;
  height: 100%;
  /* background-color: rgba(0, 0, 0, 0.5); */
  flex-direction: column;
  align-items: center;
  align-content: center;
  justify-content: center;
  flex-wrap: wrap;
`;

const ForCloseModal = styled.TouchableHighlight`
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  flex-direction: column;
  align-items: center;
  align-content: center;
  justify-content: center;
  flex-wrap: wrap;
  position: absolute;
  top: 0;
  left: 0;
`;

const ChildModal = styled.View`
  width: 90%;
  height: ${props => (props.screenHeight <= 685 ? "55%" : "42%")};
  background-color: #fff;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 8px;
  padding: 20px;
`;

const ContentButtonsOptions = styled.View`
  flex-direction: row;
  margin-top: 10px;
`;

const ButtonCancel = styled.TouchableHighlight`
  background-color: #eee;
  width: 50%;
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

const ButtonOk = styled.TouchableHighlight`
  width: 100%;
  height: 50px;
  background-color: #4285f4;
  border-radius: 50px;
  align-items: center;
  justify-content: center;
  margin-left: 5px;
`;

const TextOk = styled.Text`
  color: #fff;
  font-size: 16px;
  font-weight: bold;
`;

const ContentAvailables = styled.TouchableOpacity`
  flex-direction: row;
  text-align: center;
  align-items: center;
  justify-content: center;
  height: 48px;
  width: 98%;
  /* max-width: 170px; */
  justify-content: center;
  border-radius: 200px;
  margin-left: 5px;
  background-color: #fbfbfb;
  border: 2px solid
    ${props =>
      props.type === "AVAILABLE" && props.isAvailable
        ? "#4285f4"
        : props.type === "UNAVAILABLE" && !props.isAvailable
        ? "#e74c3c"
        : "#eee"};
`;

const TextAvailable = styled.Text`
  color: #666;
  font-weight: bold;
  font-size: 16px;
  elevation: 0;
`;

const TextPicker = styled.Text`
  color: black;
  font-size: 25px;
`;

export {
  DataContainer,
  DataSubContainer,
  DataTopView,
  HeaderText,
  ContentModal,
  ChildModal,
  ForCloseModal,
  /** */
  ContentButtonsOptions,
  ButtonCancel,
  TextCancel,
  ButtonOk,
  TextOk,
  TextAvailable,
  ContentAvailables,
  TextPicker
};
