import styled from "styled-components";

const ContainerReviewSection = styled.View`
  flex: 1;
  flex-direction: column;
  padding-bottom: 8px;
`;

const ContentValuesReviewLocation = styled.View`
  flex-direction: row;
  margin-top: 5px;
`;

const TextAddress = styled.Text`
  font-size: 14px;
  color:#444;
  font-weight:800;
`;
const TextAddressLink = styled.Text`
  font-size: 14px;
  color: #4285f4;
  font-weight:800;
`;

const ContentLoadingData = styled.View`
  flex-direction: row;
  margin-top: 5px;
  /* height: 25px; */
  align-self: flex-end;
`;

const LoadingDataTouchableOpacity = styled.TouchableOpacity`
  color: #444;

  text-align: center;
  align-items: center;
  justify-content: center;

  background-color: #4285f4;
  /* width: 100%; */
  height: 48px;
  width: 49%;
  max-width: 170px;
  justify-content: center;
  border-radius: 200px;
  margin-left: 16px;
  /* margin-right: 16px; */
`;

const TextLoadingData = styled.Text`
  flex-direction: row;
  text-align: center;
  color: #4285f4;
  font-size: 14px;
`;

const TextForButtonBlue = styled.Text`
  /* text-align: center;
  align-items: center;
  justify-content: center; */
  /* margin-top: 5px; */
  color: #fff;
  font-size: 14px;
  /* padding: 10px; */
  /* height: 30px; */
  /* width: 100%; */
  /* max-width: 200px; */
  /* border-radius: 5px; */

  /* height: 48px;
  /* width: 49%; 
  max-width: 170px;
  justify-content: center;
  border-radius: 200px;
  margin-left: 16px;
  margin-right: 16px; */
  elevation: 0;
`;

const Label = styled.Text`
  color: gray;
  font-size: 14px;
  width: 80px;
`;

export {
  ContainerReviewSection,
  ContentValuesReviewLocation,
  TextAddress,
  ContentLoadingData,
  LoadingDataTouchableOpacity,
  TextLoadingData,
  TextForButtonBlue,
  Label,
  TextAddressLink
};

import { StyleSheet, Dimensions } from "react-native";

const window = Dimensions.get("window");

const styles = StyleSheet.create({

  formItem: {
    // paddingTop: 16,
    // marginLeft: 32,
    // marginRight: 32
  },
  textInput: {
    fontSize: 16,
    paddingLeft: 12,
    color: "#444444",
    marginTop:-15
  },
  textArea:{
    fontSize: 16,
    paddingLeft: 12,
    borderColor: "#cccccc",
    borderWidth: 1,
    color: "#444444",
    backgroundColor: "white",
    width:'100%',
    borderRadius:4,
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

