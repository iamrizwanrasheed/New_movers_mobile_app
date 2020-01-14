import styled from "styled-components";

const ContainerWhoSection = styled.View`
  flex: 1;
  flex-direction: column;
  padding-bottom: 8;
`;

const ContentWhoValues = styled.View`
  flex-direction: row;
  margin-top: ${props => (props.isFirst ? 0 : 5)};
`;

const Label = styled.Text`
  color: gray;
  font-size: 14;
  width: 80;
`;

const Values = styled.Text`
  flex: 1;
  text-align: left;
  margin-left: 8;
  font-size: 14;
`;

export { ContainerWhoSection, ContentWhoValues, Label, Values };
