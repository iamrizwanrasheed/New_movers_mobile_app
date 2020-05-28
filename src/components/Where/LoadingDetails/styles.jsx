import styled from "styled-components";

const ContainerWhenSection = styled.View`
  flex: 1;
  flex-direction: column;
  padding-bottom: 8px;
`;

const ContentValuesWhenSection = styled.View`
  flex-direction: row;
  padding-top: 5px;
`;

const Label = styled.Text`
  color: gray;
  font-size: 14px;
  width: 80%;
`;

const Values = styled.Text`
  flex: 1;
  text-align: left;
  margin-left: 8px;
  font-size: 14px;
`;
const TextAddress = styled.Text`
  font-size: 14px;
  color: white;
  font-weight: 800;
`;
const TextPhoto = styled.Text`
  font-size: 14px;
  color: white;
  font-weight: 800;
`;
const LocationContent = styled.View`
  flex-direction: row;
  margin-top: 10px;
`;

const LocationTitleContent = styled.View`
  flex: 1;
  flex-direction: row;
  margin-top: 10px;
  border-bottom-width: 0.5px;
  border-color: gray;
  padding-bottom: 3px;
`;

const LocationTitleText = styled.Text`
  margin-left: 8px;
  font-size: 16px;
  color: rgba(0, 0, 0, 0.5);
  font-weight: bold;
`;

const LocationInput = styled.TextInput`
  flex: 1;
  text-align: center;
  margin-left: 8px;
  font-size: 14px;
  background-color: rgba(255, 255, 255, 03);
  border-width: 0.5px;
  border-color: gray;
  border-radius: 5px;
  height: 40px;
`;

export {
  ContainerWhenSection,
  ContentValuesWhenSection,
  Label,
  Values,
  LocationContent,
  LocationTitleContent,
  LocationTitleText,
  LocationInput,
  TextAddress,
  TextPhoto
};
