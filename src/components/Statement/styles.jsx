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
  width: 130px;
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

export {
  DataContainer,
  DataSubContainer,
  DataTopView,
  HeaderText,
  ButtonData,
  TextBtnDate
};
