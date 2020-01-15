import styled from "styled-components";

const ContainerHowSection = styled.View`
  flex: 1;
  flex-direction: column;
  padding-bottom: 8px;
`;

const ContentValuesHowSection = styled.View`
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

export { ContainerHowSection, ContentValuesHowSection, Label, TagValue };
