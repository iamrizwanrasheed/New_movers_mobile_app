import styled from "styled-components";

const ContainerWhoSection = styled.View`
  flex: 1;
  flex-direction: column;
  padding-bottom: 8px;
`;

const ContentWhoValues = styled.View`
  flex-direction: row;
  margin-top: ${props => (props.isFirst ? "0px" : "5px")};
`;

const Label = styled.Text`
  color: gray;
  font-size: 14px;
  width: 80px;
`;

const Values = styled.Text`
  flex: 1;
  text-align: left;
  margin-left: 8px;
  font-size: 14px;
`;

export { ContainerWhoSection, ContentWhoValues, Label, Values };
