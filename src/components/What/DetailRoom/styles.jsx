import { StyleSheet, Dimensions } from "react-native";

const window = Dimensions.get("window");

const styles = StyleSheet.create({
  modal: {
    alignSelf: "center",
    flex: 1,
    width: "85%",
  },
  photoModal: {
    alignSelf: "center",
    flex: 1,
    width: '100%',
    justifyContent:"flex-end"
  },
  title: {
    fontSize: 20,
    textAlign: "center",
    fontFamily: "OpenSans-bold",
    fontWeight: "600",
    textTransform: "capitalize",
  },
  titleModal: {
    fontSize: 20,
    paddingLeft:15,   
    textAlign: "center",
    fontFamily: "OpenSans-bold",
    fontWeight: "600",
    textTransform: "capitalize",
  },
  header:{
    justifyContent:'flex-start',
    alignItems:'center',
    flexDirection:'row',
    padding:10,
    backgroundColor:"#fff"
  },
  textList:{
    fontWeight:'400',
    fontSize:15,
  },
  listItem:{
    backgroundColor:'#FFFFF7',
    borderRadius:10,
    borderBottomWidth:1,
    height:45,
    elevation:0.5,
    justifyContent:'center',
  },
  list:{
    fontSize: 20,
    textAlign: "center",
    padding:15,
    textTransform: "capitalize",
  },
  container: {
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 15,
    height: 150,
    justifyContent: "center",
    marginVertical: 10,
    overflow: "hidden",
    width: 150,
    marginRight:10
  },
  image: {
    height: "100%",
    width: "100%",
  },
  Btn:{
    alignSelf:'flex-end',
    height: 45,
    justifyContent: "center",
    borderRadius: 200,
    padding:15,
    marginTop: 10,
    backgroundColor: "#4285f4",
    elevation: 0.5
  },
  BtnView:{
    flexDirection:'row',
    justifyContent:'space-around',
    backgroundColor:"#fff",
    paddingBottom:20
  },
  inputView:{
    borderColor:'gray',
    borderWidth:1,
    height:80,
    marginRight:15,
    padding:5
  }
});

export default styles;

