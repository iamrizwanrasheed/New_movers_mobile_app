import styled from "styled-components";
import {Colors} from '../../constants/colors';
import { StyleSheet, Dimensions } from "react-native";

const windowWidth = Dimensions.get('window').width;
const styles = StyleSheet.create({
  ContentDarkLogo: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    paddingTop: 39,
    marginTop: 24,
    paddingLeft: 0,
    borderBottomColor: Colors.blue2,
    borderBottomWidth: 0.8,
    marginHorizontal: 24,
    paddingBottom: 16
  },
  TextVersionApp: {
    fontSize: 12,
    color: Colors.blue3,
    width: "100%",
    marginHorizontal: 24,
  },
  ContentList: {
    flex: 1,
    borderBottomColor: Colors.blue2,
    borderBottomWidth: 0.8,
    marginHorizontal: 24,
    marginBottom: 8,
    paddingRight: 16,
    marginLeft: 24
  },
  Title: {
    marginLeft: 8,
    fontWeight: 600,
    color: Colors.blue6
  },
  CompanyName: {
    fontWeight:"bold",
    fontFamily: "OpenSans-bold",
    fontSize:20,
    paddingBottom:4, 
    color: Colors.blue6, 
    borderTopColor: Colors.blue2, 
    borderTopWidth: 0.8, 
    width: "100%", 
    marginRight: 24,
    marginTop: 24,
    paddingTop: 16,

  },
});
export default styles;



// const ContentDarkLogo = styled.View`
//   flex: 1;
//   flex-direction: row;
//   align-items: center;
//   height: 100px;
//   padding-top: 20px;
//   padding-left: 14px;
//   margin-top: 24px;
// `;

// const TextVersionApp = styled.Text`
//   color: {Colors.blue2}
//   font-size: 14px;
//   margin-left: 16px;
//   margin-top: 16px;
// `;

// const ContentList = styled.View`
//   flex: 1;
//   padding-top: 10px;
// `;

// const Title = styled.Text`
//   margin-left: 5px;
// `;

// export { ContentDarkLogo, TextVersionApp, ContentList, Title };
