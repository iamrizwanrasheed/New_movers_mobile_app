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

const ContentShareTypeAndDate = styled.View`
  flex: 1;
  margin-right: 15px;
`;

const TextShareType = styled.Text`
  color: #444444;
  font-size: 14px;
  overflow: hidden;
  padding-left: 1;
  padding-left: 0;
  font-weight: bold;
`;

const TextDate = styled.Text`
  color: #444444;
  font-size: 13px;
  overflow: hidden;
  padding-left: 0;
  font-weight: bold;
`;

const ContentBlocks = styled.View`
  flex: 3;
  flex-direction: row;
  padding-left: 3px;
  justify-content: space-around;
`;

const BlockSmall = styled.View`
  width: 27%;
  text-align: right;
  align-self: flex-end;
  align-items: flex-end;
  justify-content: flex-end;
`;

const GreyText = styled.Text`
  color: #444444;
  font-size: 13px;
  overflow: hidden;
  padding-left: 1;
`;

const Block = styled.View`
  width: 32%;
  text-align: right;
  align-self: flex-end;
  align-items: flex-end;
  justify-content: flex-end;
`;

const DataBottomView = styled.View`
  width: 100%;
`;

const NoteText = styled.Text`
  font-size: 14px;
  color: gray;
`;

export {
  DataContainer,
  DataSubContainer,
  DataTopView,
  ContentShareTypeAndDate,
  TextShareType,
  TextDate,
  ContentBlocks,
  BlockSmall,
  Block,
  GreyText,
  DataBottomView,
  NoteText
};
