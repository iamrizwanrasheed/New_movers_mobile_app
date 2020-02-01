import styled from "styled-components";

const ContainerWhereSection = styled.View`
  flex: 1;
  flex-direction: column;
  padding-bottom: 8px;
`;

const ContentValuesWhereLocation = styled.View`
  flex-direction: row;
  margin-top: 5px;
`;

const TextAddress = styled.Text`
  font-size: 14px;
  color: #444;
`;

const ContentLoadingData = styled.View`
  flex-direction: row;
  margin-top: 5px;
  height: 25px;
  align-self: flex-end;
`;

const LoadingDataTouchableOpacity = styled.TouchableOpacity`
  color: #444;
`;

const TextLoadingData = styled.Text`
  flex-direction: row;
  text-align: center;
  color: #4285f4;
  font-size: 14px;
`;

const ButtonBlue = styled.Text`
  text-align: center;
  align-items: center;
  justify-content: center;
  margin-top: 5px;
  color: #fff;
  font-size: 14px;
  padding: 10px;
  /* height: 30px; */
  width: 100%;
  max-width: 200px;
  border-radius: 5px;
  background-color: #4285f4;
`;

export {
  ContainerWhereSection,
  ContentValuesWhereLocation,
  TextAddress,
  ContentLoadingData,
  LoadingDataTouchableOpacity,
  TextLoadingData,
  ButtonBlue
};
