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

const ButtonData = styled.TouchableOpacity`
  padding-left: 25px;
  height: 40px;
  width: 140px;
  font-size: 16px;
  border-radius: 4px;
  border-width: 1px;
  background-color: #fff;
  border-color: #ccc;
`;

const TextBtnDate = styled.Text`
  font-size: 15px;
  left: 10px;
  top: 10px;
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
  width: 70%;
  height: 50%;
  background-color: #fff;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 8px;
`;

const ContentButtonsOptions = styled.View`
  flex-direction: row;
  margin-top: 20px;
`;

const ButtonCancel = styled.TouchableHighlight`
  background-color: #fff;
  width: 120px;
  height: 50px;
  /* border: 1px solid #4285f4; */
  border-radius: 50px;
  /* align-content: center; */
  align-items: center;
  justify-content: center;
  margin-right: 5px;

  /* padding: 20px; */
`;

const TextCancel = styled.Text`
  color: #4285f4;
  font-size: 16px;
`;

const ButtonOk = styled.TouchableHighlight`
  width: 120px;
  height: 50px;
  background-color: #4285f4;
  border-radius: 50px;
  /* align-content: center; */
  align-items: center;
  justify-content: center;
  margin-left: 5px;

  /* padding: 20px; */
`;

const TextOk = styled.Text`
  color: #fff;
  font-size: 16px;
`;

export {
  DataContainer,
  DataSubContainer,
  DataTopView,
  HeaderText,
  ButtonData,
  TextBtnDate,
  ContentModal,
  ChildModal,
  ForCloseModal,
  /** */
  ContentButtonsOptions,
  ButtonCancel,
  TextCancel,
  ButtonOk,
  TextOk
};
