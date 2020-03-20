import styled from "styled-components";

const ContentModal = styled.View`
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  flex-direction: column;
  align-items: center;
  align-content: center;
  justify-content: center;
  flex-wrap: wrap;
`;

const ChildModal = styled.View`
  width: 70%;
  height: 40%;
  /* margin-top: 70%; */
  background-color: #fff;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  /* align-self: center; */
  /* align-content: flex-end; */
  /* flex-wrap: wrap; */
  border-radius: 8px;
`;

const ChildModalNumber = styled.View`
  width: 70%;
  height: 40%;
  /* margin-top: 70%; */
  background-color: #fff;
  flex-direction: row;
  /* justify-content: center;
  align-items: center; */

  /* align-self: center; */
  /* align-content: flex-end; */
  flex-wrap: wrap;
  border-radius: 8px;
`;

const ContentHour = styled.View`
  /* margin-top: 70%; */
  /* background-color: #fff; */
  flex-direction: row;
  justify-content: center;
  align-items: center;

  /* align-content: space-between; */
  /* align-content: flex-end; */
  /* flex-wrap: wrap; */
`;

const ContentButton = styled.TouchableHighlight`
  background-color: #eee;
  border: 1px solid #ccc;
  align-items: center;
  width: 60px;
  height: 60px;
  justify-content: center;
`;

const ContentPMAM = styled.TouchableHighlight`
  background-color: #264b7f;
  /* border: 1px solid #ccc; */
  align-items: center;
  width: 60px;
  height: 60px;
  margin-left: 10px;
  justify-content: center;
`;

const ContentTextNumber = styled.TouchableHighlight`
  /* background-color: #eee; */
  /* border: 1px solid #ccc; */
  width: 60px;
  height: 60px;
  justify-content: center;
  align-content: center;
  align-items: center;
`;

const TextNumber = styled.Text`
  font-size: 30px;
  text-align: center;
`;

const ContentButtonsOptions = styled.View`
  flex-direction: row;
  margin-top: 20px;
`;

const ButtonCancel = styled.TouchableHighlight`
  background-color: #fff;
  width: 120px;
  height: 50px;
  /* border: 1px solid #4285f4; */
  border-radius: 50px;
  /* align-content: center; */
  align-items: center;
  justify-content: center;
  margin-right: 5px;

  /* padding: 20px; */
`;

const TextCancel = styled.Text`
  color: #4285f4;
  font-size: 16px;
`;

const ButtonOk = styled.TouchableHighlight`
  width: 120px;
  height: 50px;
  background-color: #4285f4;
  border-radius: 50px;
  /* align-content: center; */
  align-items: center;
  justify-content: center;
  margin-left: 5px;

  /* padding: 20px; */
`;

const TextOk = styled.Text`
  color: #fff;
  font-size: 16px;
`;

const ContentButtonPicker = styled.TouchableHighlight`
  height: 55px;
  background-color: #ffffff;
  border-radius: 5;
  overflow: hidden;
  border: 1px solid #ccc;
  justify-content: center;
`;

const TextPicker = styled.Text`
  color: black;
  font-size: 25px;
`;

const ContentNumbers = styled.TouchableHighlight`
  height: 55px;
  width: 55px;
  background-color: #ffffff;
  border-radius: 5;
  overflow: hidden;
  border: 1px solid #ccc;
  justify-content: center;
  align-items: center;
  margin-left: 2px;
  margin-top: 5px;
`;

export {
  ContentPMAM,
  ContentModal,
  ChildModalNumber,
  ChildModal,
  ContentHour,
  ContentButton,
  ContentTextNumber,
  TextNumber,
  ContentButtonsOptions,
  ButtonCancel,
  TextCancel,
  ButtonOk,
  TextOk,
  TextPicker,
  ContentButtonPicker,
  ContentNumbers
};
