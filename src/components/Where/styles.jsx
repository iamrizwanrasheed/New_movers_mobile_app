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

export {
  ContainerWhereSection,
  ContentValuesWhereLocation,
  TextAddress,
  ContentLoadingData,
  LoadingDataTouchableOpacity,
  TextLoadingData
};
