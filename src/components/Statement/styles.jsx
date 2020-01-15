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

export { DataContainer, DataSubContainer, DataTopView, HeaderText };
