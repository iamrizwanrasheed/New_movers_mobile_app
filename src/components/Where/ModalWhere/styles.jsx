import styled from "styled-components";

const ContentModal = styled.View`
  width: 96%;
  height: 85%;
  background-color: #fff;
  flex-direction: row;
  align-self: center;
  justify-content: center;
  flex-wrap: wrap;
  border-radius: 8px;
`;

const ContentTitleModal = styled.View`
  margin-top: 30px;
  width: 90%;
  flex-direction: column;
  align-self: center;
  /* align-items: center; */
  justify-content: center;
`;

const TitleLoading = styled.Text`
  color: #4c4c4c;
  font-weight: bold;
  font-size: 20px;
`;

const StartAddressTextModal = styled.Text`
  color: gray;
  font-size: 14px;
`;

const ContentBuildAndFloor = styled.View`
  flex-direction: row;
  justify-content: space-between;
  width: 90%;
`;

const ContentValuesBuildAndFloor = styled.View`
  flex-direction: column;
  width: 48%;
`;

const LabelBuildAndFloor = styled.Text`
  color: gray;
  font-size: 16px;
  font-weight: bold;
`;

const ValueBuildAndFloor = styled.TextInput`
  color: gray;
  font-size: 20px;
  padding: 5px;
  border-color: gray;
  border-radius: 5px;
  border-width: 0.5px;
  height: 40px;
`;

const ContentParking = styled.View`
  flex-direction: column;
  width: 90%;
  margin-top: 5px;
`;

// const LabelParking = styled.Text``
const ValueParking = styled.TextInput`
  color: gray;
  font-size: 20px;
  padding: 5px;
  border-color: gray;
  border-radius: 5px;
  border-width: 0.5px;
  height: 40px;
`;

const ContentTruck = styled.View`
  flex-direction: row;
  justify-content: space-between;
  width: 90%;
`;

const ContentValuesTruck = styled.View`
  flex-direction: column;
  width: 30%;
`;

const LabelTruck = styled.Text`
  color: gray;
  font-size: 16px;
  font-weight: bold;
`;

const ValueTruck = styled.TextInput`
  color: gray;
  font-size: 20px;
  padding: 5px;
  border-color: gray;
  border-radius: 5px;
  border-width: 0.5px;
  height: 40px;
`;

const ContentWheelchair = styled.View`
  flex-direction: row;
  justify-content: space-between;
  width: 25%;
  margin-top: 5px;
  background-color: red;
`;

const LabelWheelchair = styled.Text`
  color: gray;
  font-size: 14px;
  font-weight: bold;
  width: 88%;
`;

const ContentCheckbox = styled.View`
  width: 12%;
`;

const ContentButtonModal = styled.View`
  width: 90%;
  flex-direction: column;
  align-self: center;
  align-items: flex-end;
  justify-content: center;
  margin-top: 20px;
`;

const ButtonCloseModal = styled.Text`
  text-align: center;
  align-items: center;
  justify-content: center;
  margin-top: 5px;
  color: #fff;
  font-size: 14px;
  padding: 10px;
  /* height: 30px; */
  width: 55%;
  max-width: 170px;
  border-radius: 5px;
  background-color: #4285f4;
`;

const NotesContent = styled.Text`
  font-size: 20px;
  padding: 5px;
  height: 40px;
`;

export {
  ContentModal,
  ContentTitleModal,
  TitleLoading,
  StartAddressTextModal,
  ContentBuildAndFloor,
  ContentValuesBuildAndFloor,
  LabelBuildAndFloor,
  ValueBuildAndFloor,
  ContentParking,
  ValueParking,
  ContentTruck,
  ContentValuesTruck,
  LabelTruck,
  ValueTruck,
  ContentWheelchair,
  LabelWheelchair,
  ContentCheckbox,
  ContentButtonModal,
  ButtonCloseModal,
  NotesContent
};
