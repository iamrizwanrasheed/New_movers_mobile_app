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

export { ContainerWhenSection, ContentValuesWhenSection, Label, Values };
