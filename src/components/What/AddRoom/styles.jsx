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
  font-weight:800;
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
  TextAddress
};
import { StyleSheet, Dimensions } from "react-native";

const window = Dimensions.get("window");

const styles = StyleSheet.create({

  formItem: {
    // paddingTop: 16,
    // marginLeft: 32,
    // marginRight: 32
  },
  modalBackground: {
    flex: 1,
    // alignItems: 'center',
    // justifyContent: 'space-around',
    backgroundColor: 'white'
  },
  header:{
    flexDirection:'row', 
    justifyContent:'space-between',
    marginTop:15
  },
  back:{
    width: 30,
    height: 30, 
    marginLeft: 15, 
    justifyContent:'flex-end' 
  },
  textInput: {
    height: 45,
    fontSize: 16,
    paddingLeft: 16,
    borderColor: "#BDBDBD",
    borderWidth: 1,
    color: "black",
    backgroundColor: "white",
    // marginLeft:-10
  },
  modalBtn: {
    height: 45,
    width: "49%",
    maxWidth: 120,
    justifyContent: "center",
    borderRadius: 200,
    marginTop:10,
    // backgroundColor: "#4285f4",
    elevation: 0
  },
  modalBtnSecondary: {
    backgroundColor: "#444"
  },
  textArea:{
    fontSize: 16,
    paddingLeft: 16,
    borderColor: "#BDBDBD",
    borderWidth: 1,
    color: "black",
    backgroundColor: "white",
    width:'100%'
  },

  image: {
    width: 230,
    height: 27,
    alignSelf: "center",
    marginBottom: 32
  },
  textError: {
    color: "red",
    marginLeft: 32
  },
  goButton: {
    width: 0.4 * window.width,
    height: 56,
    backgroundColor: "#4285f4",
    borderRadius: 100,
    marginTop: 32,
    justifyContent: "center",
    alignSelf: "center",
    flexDirection: "row"
  },
  goButtonText: {
    color: "white",
    fontSize: 20
  }
});

export default styles;