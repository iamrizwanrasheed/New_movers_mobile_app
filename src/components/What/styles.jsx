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
const TextAddress = styled.Text`
  font-size: 14px;
  color: #444;
  font-weight:800;
  fontFamily:'OpenSans-bold';
  padding-left:10;padding-right:10;
`;
export { ContainerWhatSection,TextAddress, ContentValuesWhatSection, Label, TagValue };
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
    marginTop:-20,
    height:56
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
  },
  item: {
    flexDirection:'row',
    backgroundColor: 'white',
    marginBottom:10,
                borderWidth: 1,
                borderRadius:4,
                borderColor: "#cccccc",
  },
  title: {
    fontSize: 16,
    textAlign:'center'
  },
  lablenew:{
    paddingLeft: 5,
    color: "#666666",
    fontSize: 12,
    fontWeight: "600",
    fontFamily: "OpenSans-bold",
    width: "100%",
    marginBottom: 3,
    minHeight: 16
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
    backgroundColor: "#ccc"
  },
  textBold: {
    fontWeight: "900"
  },
  list: {
    backgroundColor: '#fff',
    position: 'absolute'
  },
  listRow: {
    paddingVertical: 8,
    paddingHorizontal: 10,
   
  },
  listWrapper: {
    flexDirection: 'row'
  },
  listIcon: {
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.38)',
    height: 40,
    width: 40,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10
  },
  listInitials: {
    fontSize: 20,
    lineHeight: 24,
    color: '#fff'
  },
  listNameText: {
    color: 'rgba(0, 0, 0, 0.87)',
    fontSize: 14,
    lineHeight: 21
  },
  listEmailText: {
    color: 'rgba(0, 0, 0, 0.54)',
    fontSize: 14,
    lineHeight: 21
  },
  coveredContent: {
    zIndex: -1
  }
});

export default styles;