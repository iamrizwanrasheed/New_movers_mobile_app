import React, { useEffect } from "react";
import * as Font from "expo-font";
import { Text, View } from "native-base";

import {
  StatusBar,
  ActivityIndicator,
  Dimensions,
  Platform
} from "react-native";

import StatementTable from "../../components/Statement/StatementTable";

const robotoRegular = require("../../assets/fonts/Roboto-Regular.ttf");
const robotoBold = require("../../assets/fonts/Roboto-Bold.ttf");

const StatementScreen = ({ fetchStatement, navigation, statement }) => {
  // const [fontLoaded, setFontLoaded] = useState(false);
  // const [loading, setLoading] = useState(true);
  const { navigate } = navigation;

  async function loadFont() {
    await Font.loadAsync({
      "roboto-regular": robotoRegular,
      "roboto-bold": robotoBold
    });
    // setFontLoaded(true);

    fetchStatement(navigate);
  }

  useEffect(() => {
    loadFont();
  }, []);

  function onRefresh() {
    fetchStatement(navigate);
  }

  if (statement.isFetching) {
    return (
      <ActivityIndicator
        animating
        color="#000"
        size="large"
        style={{
          padding: 10,
          justifyContent: "center",
          flex: 1,
          backgroundColor: "#fff",
          width: Dimensions.get("window").width
        }}
      />
    );
  }

  if (statement.data.length === 0 && statement.isFetching) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Text style={{ fontSize: 18 }}>No data found </Text>
      </View>
    );
  }

  return (
    <View style={{ backgroundColor: "#fff", flex: 1 }}>
      <StatusBar
        barStyle={Platform.OS === "ios" ? "default" : "dark-content"}
      />
      <StatementTable
        onRefresh={onRefresh}
        data={statement.data}
        loading={statement.isFetching}
      />
      {/* <StatementTable
        onRefresh={onRefresh}
        data={statement.data}
        loading={statement.isFetching}
      /> */}
    </View>
  );
};

// /////////////////////////////////////////////////
StatementScreen.navigationOptions = () => ({
  headerShown: false
});

export default StatementScreen;

// import React from "react";
// import Expo from "expo";
// import * as Font from "expo-font";
// import {
//   Body,
//   Button,
//   Text,
//   View,
//   Container,
//   Icon,
//   Content,
//   Card,
//   CardItem
// } from "native-base";

// import { connect } from "react-redux";
// import {
//   StyleSheet,
//   Image,
//   TouchableOpacity,
//   RefreshControl,
//   Platform,
//   StatusBar,
//   AsyncStorage,
//   ActivityIndicator,
//   Dimensions
// } from "react-native";
// import {
//   getFormattedDate,
//   getCommaSeparatedValues
// } from "../../utils/helperFunction";
// import StatementTable from "../../components/Statement/StatementTable";

// const app = require("../../../app.json");
// // const _data = [
// //   {
// //     name: 'Name',
// //     my_share: '00000.00',
// //     received: '00000.00',
// //     owed_to_me: '00000.00',
// //     date: '31/12/19',
// //     note: 'These are example notes about a transaction if there are any notes'
// //   },
// //   {
// //     name: 'Carol B',
// //     my_share: '283.32',
// //     received: '947.34',
// //     owed_to_me: '-5008.39',
// //     date: '17/9/19',
// //   },
// //   {
// //     name: 'Stepan B',
// //     my_share: '443.83',
// //     received: null,
// //     owed_to_me: '-4344.37',
// //     date: '13/9/19',
// //   },
// //   {
// //     name: 'George B',
// //     my_share: '1243.20',
// //     received: '5938.23',
// //     owed_to_me: '-4788.20',
// //     date: '1/9/19',
// //   },
// //   {
// //     name: 'From Community',
// //     my_share: null,
// //     received: '9483.23',
// //     owed_to_me: '00.00',
// //     date: '31/8/19',
// //     note: 'Paid out August 31'
// //   },
// //   {
// //     name: 'Michael G',
// //     my_share: '847.48',
// //     received: null,
// //     owed_to_me: '9483.23',
// //     date: '27/8/19',
// //   },
// //   {
// //     name: 'Ian M',
// //     my_share: '387.39',
// //     received: '1298.56',
// //     owed_to_me: '8635.75',
// //     date: '26/9/19',
// //   },
// //   {
// //     name: 'Sheryl I',
// //     my_share: '624.23',
// //     received: null,
// //     owed_to_me: '7724.58',
// //     date: '22/9/19',
// //   },
// // ];
// // json
// // const _data =[
// // {
// // 'move_contract_name':"IvánC Aug12 Pla",
// // 'date': 'Mon, 12 Aug 2019',
// // 'share_type': "Driver Share",
// // 'share': "0.00",
// // 'cash': "210.00",
// // 'balance': "-34174.51",
// // 'total_shares': 0.0,
// // 'total_cash': 0.3417451e5,
// // 'total_balance': -0.93951908e6,
// // 'payment_type': "Interac",
// // 'payment_bank': "210.00",
// // 'payment_cash': "33964.51"
// // },
// // {
// // 'move_contract_name': "D3te Oct03 05",
// // 'date': 'Tue, 06 Aug 2019',
// // 'share_type':"Driver Share",
// // 'share':"0.00",
// // 'cash':"31782.00",
// // 'balance':"-33964.51",
// // 'total_shares':0.0,
// // 'total_cash':0.3396451e5,
// // 'total_balance':-0.19208986e6,
// // 'payment_type':"Cash",
// // 'payment_bank':"0.00",
// // 'payment_cash':"33964.51"
// // },
// // {
// // 'move_contract_name': "Cust3 Sep01 11",
// // 'date': 'Tue, 18 Jun 2019',
// // 'share_type':"Driver Share",
// // 'share':"0.00",
// // 'cash':"1000.00",
// // 'balance':"-2182.51",
// // 'total_shares':0.0,
// // 'total_cash':0.218251e4,
// // 'total_balance':-0.3590479e5,
// // 'payment_type':"Cash",
// // 'payment_bank':"0.00",
// // 'payment_cash':"2182.51"
// // },
// // {
// // 'move_contract_name': "D1te Oct01 05",
// // 'date': 'Tue, 09 Oct 2018',
// // 'share_type':"Driver Share",
// // 'share':"0.00",
// // 'cash':"876.51",
// // 'balance':"-1182.51",
// // 'total_shares':0.0,
// // 'total_cash':0.118251e4,
// // 'total_balance':-0.179451e4,
// // 'payment_type':"Cash",
// // 'payment_bank':"0.00",
// // 'payment_cash':"1182.51"
// // },
// // {
// // 'move_contract_name':"Cust4 Sep14 Tru",
// // 'date': 'Mon, 08 Oct 2018',
// // 'share_type':"Driver Share",
// // 'share':"0.00", 'cash':"306.00",
// // 'balance':"-306.00",
// // 'total_shares':0.0,
// // 'total_cash':0.306e3, 'total_balance':-0.306e3,
// // 'payment_type':"Cash",
// // 'payment_bank':"0.00",
// // 'payment_cash':"306.00"
// // },
// // {
// // 'move_contract_name': "",
// // 'date':"",
// // 'share_type':"Previous Balance",
// // 'share':"", 'cash':"",
// // 'balance':"0.00",
// // 'total_shares':"",
// // 'total_cash':"",
// // 'total_balance':"0.00",
// // 'payment_type':"",
// // 'payment_bank':"0.00",
// // 'payment_cash':"0.00"
// // },
// // ];
// class StatementScreen extends React.Component {
//   static navigationOptions = ({ navigation }) => ({
//     headerShown: false
//   });

//   constructor() {
//     super();
//     this.state = {
//       fontLoaded: false,
//       loading: true
//     };
//   }

//   async UNSAFE_componentWillMount() {
//     await Font.loadAsync({
//       "roboto-regular": require("../../assets/fonts/Roboto-Regular.ttf"),
//       "roboto-bold": require("../../assets/fonts/Roboto-Bold.ttf")
//     });
//     this.setState({ fontLoaded: true });
//   }

//   async componentDidMount() {
//     const { navigate } = this.props.navigation;
//     this.props.fetchStatement(navigate);
//   }

//   onRefresh(navigate) {
//     this.props.fetchStatement(navigate);
//   }

//   render() {
//     const { navigate } = this.props.navigation;
//     return this.props.statement.isFetching ? (
//       <ActivityIndicator
//         animating
//         color="#000"
//         size="large"
//         style={{
//           padding: 10,
//           justifyContent: "center",
//           flex: 1,
//           backgroundColor: "#fff",
//           width: Dimensions.get("window").width
//         }}
//       />
//     ) : this.props.statement.data.length === 0 &&
//       this.props.statement.isFetching ? (
//       <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
//         <Text style={{ fontSize: 18 }}>No data found </Text>
//       </View>
//     ) : (
//       <View style={{ backgroundColor: "#fff", flex: 1 }}>
//         <StatusBar barStyle="default" />
//         <StatementTable
//           data={this.props.statement.data}
//           loading={this.props.statement.isFetching}
//           onRefresh={() => this.onRefresh(navigate)}
//         />
//         <StatementTable
//           onRefresh={() => this.onRefresh(navigate)}
//           data={this.props.fetchStatement}
//           loading={this.props.statement.isFetching}
//         />
//       </View>
//     );
//   }
// }
// // /////////////////////////////////////////////////

// export default connect(null, null)(StatementScreen);

// const styles = StyleSheet.create({
//   headerTitleBody: {
//     flex: 1,
//     flexDirection: "row",
//     justifyContent: "center",
//     alignItems: "center"
//   },
//   headerTitleBodyImage: {
//     width: 22,
//     height: 22,
//     alignSelf: "center"
//   },
//   headerTitleBodyText: {
//     fontSize: 18,
//     color: "gray",
//     marginLeft: 5,
//     alignSelf: "center"
//   },
//   headerLeftContainer: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center"
//   },
//   headerLeftContainerIcon: {
//     color: "gray"
//   },
//   headerRightText: {
//     color: "#ccc",
//     fontSize: 12,
//     marginRight: 8,
//     marginTop: 4,
//     alignSelf: "flex-start"
//   }
// });
