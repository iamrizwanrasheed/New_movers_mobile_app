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

const TextAddressLink = styled.Text`
  font-size: 14px;
  color: #4285f4;
  font-weight: 600;
  font-family: "OpenSans-bold";
`;

const ContentLoadingData = styled.View`
  flex-direction: row;
  margin-top: 5px;
  /* height: 25px; */
  align-self: flex-end;
`;

const LoadingDataTouchableOpacity = styled.TouchableOpacity`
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

const TextLoadingData = styled.Text`
  flex-direction: row;
  text-align: center;
  color: #4285f4;
  font-size: 14px;
`;

const TextForButtonBlue = styled.Text`
  color: #fff;
  font-size: 14px;
  elevation: 0;
`;

export {
  ContainerWhereSection,
  ContentValuesWhereLocation,
  TextAddress,
  TextAddressLink,
  ContentLoadingData,
  LoadingDataTouchableOpacity,
  TextLoadingData,
  TextForButtonBlue
};
