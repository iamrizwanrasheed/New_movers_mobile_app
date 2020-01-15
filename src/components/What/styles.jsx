import styled from "styled-components";

const ContainerWhatSection = styled.View`
  flex: 1;
  flex-direction: column;
  padding-bottom: 8px;
`;

const ContentValuesWhatSection = styled.View`
  flex-direction: row;
  margin-top: ${props => (props.isFirst ? "0px" : "5px")};
`;

const Label = styled.Text`
  color: gray;
  font-size: 14px;
  width: 80%;
`;

const TagValue = styled.Text`
  flex: 1;
  text-align: left;
  margin-left: 8px;
  font-size: 14px;
`;

export { ContainerWhatSection, ContentValuesWhatSection, Label, TagValue };
