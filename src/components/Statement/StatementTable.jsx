import React, { useState, useEffect } from "react";
import { Text, View } from "native-base";
import * as Font from "expo-font";
import {
  FlatList,
  AsyncStorage,
  ActivityIndicator,
  RefreshControl
} from "react-native";
import { FontAwesome } from "@expo/vector-icons"; // AntDesign is comment
// import DatePicker from "react-native-datepicker";
import DatePicker from "@react-native-community/datetimepicker";
import { getStatement } from "../../api";

import styles from "./stylesNatives";
import { ButtonData, TextBtnDate } from "./styles";
import DataContainerComponent from "./DataContainer";

const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec"
];

let today = new Date();
let pre = new Date();
pre.setDate(pre.getDate() - 30);

// console.warn(`pre ${pre}`);
// console.warn(`today ${today}`);
// ///////////////
let dd2 = pre.getDate();
let mm2 = pre.getMonth() + 1; // January is 0!

const yyyy2 = pre.getFullYear();
// if (dd2 < 10) {
//   dd2 = `0${dd2}`;
// }
// if (mm2 < 10) {
//   mm2 = `0${mm2}`;
// }

// pre = `${dd2} ${monthNames[Number(mm2 - 1)]} ${yyyy2}`;
pre = new Date(yyyy2, mm2, dd2);
// ///////////////
let dd = today.getDate();
let mm = today.getMonth() + 1; // January is 0!

const yyyy = today.getFullYear();
// if (dd < 10) {
//   dd = `0${dd}`;
// }
// if (mm < 10) {
//   mm = `0${mm}`;
// }

// today = `${dd} ${monthNames[Number(mm - 1)]} ${yyyy}`;
today = new Date(yyyy, mm, dd);
// export default class StatementTable extends React.Component {
const StatementTable = props => {
  const [showDateTo, setShowDateTo] = useState(false);
  const [showDateFrom, setShowDateFrom] = useState(false);

  const [fontLoaded, setFontLoaded] = useState(false);
  const [dateFrom, setDateFrom] = useState(pre);
  const [dateTo, setDateTo] = useState(today);
  const [stateData, setStateData] = useState([]);
  const [stateLoading, setStateLoading] = useState(false);
  // constructor(props) {
  //   super(props);
  //   this.state = {
  // fontLoaded: false,
  // dateFrom: pre,
  // dateTo: today,
  // data: [],
  // loading: false
  //   };
  // }

  async function loadFont() {
    await Font.loadAsync({
      "roboto-regular": require("../../assets/fonts/Roboto-Regular.ttf"),
      "roboto-bold": require("../../assets/fonts/Roboto-Bold.ttf")
    });
    setFontLoaded(true);
  }
  useEffect(() => {
    loadFont();
  }, []);

  // async UNSAFE_componentWillMount() {
  //   await Font.loadAsync({
  //     "roboto-regular": require("../../assets/fonts/Roboto-Regular.ttf"),
  //     "roboto-bold": require("../../assets/fonts/Roboto-Bold.ttf")
  //   });
  //   this.setState({ fontLoaded: true });
  // }

  // renderItem(item) {
  //   // eslint-disable-next-line prettier/prettier
  //   return (
  //     <DataContainerComponent item={item} />
  //   );
  // }

  function renderItem(item) {
    return <DataContainerComponent item={item} />;
  }

  function sendDataFun(startDate, endDate) {
    setStateLoading(true);
    AsyncStorage.getItem("access_token", (err, token) => {
      AsyncStorage.getItem("company", (err, company) => {
        AsyncStorage.getItem("user_id", (err, user_id) => {
          getStatement(token, company, user_id, startDate, endDate)
            .then(response => {
              if (response.status === "ok") {
                setStateData(response.data);
                setStateLoading(false);
              } else {
                setStateLoading(false);
              }
            })
            .catch(err => {
              setStateLoading(false);
            });
        });
      });
    });
  }

  function getDateFormat(date) {
    let dd = date.getDate();
    let mm = date.getMonth();
    const yyyy = date.getFullYear();
    if (dd < 10) {
      dd = `0${dd}`;
    }
    // const date_temp = date.split(" ");
    let [index] = monthNames.filter((x, index) => index === mm);

    // index += 1;
    const comb_date = `${dd}/${index}/${yyyy}`;
    return comb_date;
  }

  function convertDateToShow(date) {
    let dd = date.getDate();
    let mm = date.getMonth();

    const yyyy = date.getFullYear();
    if (dd < 10) {
      dd = `0${dd}`;
    }
    // if (mm < 10) {
    //   mm = `0${mm}`;
    // }

    return `${dd} ${monthNames[Number(mm)]} ${yyyy}`;
  }

  function datePikerFun(text) {
    return (
      <DatePicker
        style={{ width: 136 }}
        value={text === "from" ? dateFrom : dateTo}
        mode="date"
        placeholder="select date"
        format="DD MMM YYYY"
        minimumDate={new Date(2016, 4, 0)}
        confirmBtnText="Confirm"
        cancelBtnText="Cancel"
        // iconComponent={
        //   <FontAwesome
        //     name="calendar"
        //     size={20}
        //     color="#ccc"
        //     style={{ position: "absolute", left: 10, top: 10 }}
        //   />
        // }
        // customStyles={{
        //   dateInput: {
        //     paddingLeft: 25,
        //     height: 40,
        //     fontSize: 16,
        //     borderRadius: 4,
        //     borderWidth: 1,
        //     backgroundColor: "#fff",
        //     borderColor: "#ccc"
        //   },
        //   placeholderText: {
        //     fontSize: 15
        //   },
        //   dateText: {
        //     fontSize: 15
        //   }
        //   // ... You can check the source to find the other keys.
        // }}
        onChange={(event, date) => {
          setShowDateFrom(false);
          setShowDateTo(false);
          text === "from"
            ? sendDataFun(getDateFormat(date), getDateFormat(dateTo))
            : sendDataFun(getDateFormat(dateFrom), getDateFormat(date));
          text === "from" ? setDateFrom(date) : setDateTo(date);
        }}
      />
    );
  }

  function onRefreshLocal() {
    setFontLoaded(false);
    setDateFrom(pre);
    setDateTo(today);
    setStateData([]);
    setStateLoading(false);

    props.onRefresh();
  }

  function renderSeparator() {
    <View style={{ height: 1, width: "100%", backgroundColor: "red" }} />;
  }

  // render() {
  const { data, loading } = props;

  return data.length > 0 ? (
    <View style={{ flex: 1 }}>
      <View
        style={{
          flexDirection: "row",
          backgroundColor: "#eeeeee",
          padding: 5,
          height: 80,
          justifyContent: "space-between",
          paddingTop: 1
        }}
      >
        <View
          style={{
            flexDirection: "column",
            paddingBottom: 0,
            paddingTop: 14,
            paddingLeft: 10
          }}
        >
          <Text
            style={{
              color: "#888",
              fontWeight: "600",
              fontSize: 12,
              paddingBottom: 4
            }}
          >
            FROM:
          </Text>

          <ButtonData onPress={() => setShowDateFrom(!showDateFrom)}>
            <FontAwesome
              name="calendar"
              size={20}
              color="#ccc"
              style={{ position: "absolute", left: 10, top: 10 }}
            />
            <TextBtnDate>{convertDateToShow(dateFrom)}</TextBtnDate>
          </ButtonData>

          {showDateFrom && datePikerFun("from")}
        </View>

        {/* /////////////////// */}
        <View
          style={{
            flexDirection: "column",
            paddingBottom: 0,
            paddingTop: 14,
            paddingRight: 10
          }}
        >
          <Text
            style={{
              color: "#888",
              fontWeight: "600",
              fontSize: 12,
              paddingBottom: 4
            }}
          >
            TO:
          </Text>

          <ButtonData onPress={() => setShowDateTo(!showDateTo)}>
            <FontAwesome
              name="calendar"
              size={20}
              color="#ccc"
              style={{ position: "absolute", left: 10, top: 10 }}
            />
            <TextBtnDate>{convertDateToShow(dateTo)}</TextBtnDate>
          </ButtonData>

          {showDateTo && datePikerFun("to")}
        </View>
      </View>
      <View style={styles.header}>
        <View style={{ flex: 1, marginRight: 12, flexDirection: "row" }}>
          <Text style={styles.headerText}>SOURCE</Text>
        </View>
        <View
          style={{
            flex: 3,
            flexDirection: "row",
            justifyContent: "space-around"
          }}
        >
          <Text style={[styles.headerText, { marginRight: 0 }]}>MY SHARE</Text>
          <Text style={styles.headerText}>RECEIVED</Text>
          <Text style={styles.headerText}>OWED TO ME </Text>
        </View>
      </View>

      {!stateLoading ? (
        <View>
          {!loading && data && data.length > 0 && (
            <FlatList
              contentContainerStyle={{
                marginBottom: 130,
                paddingBottom: 130
              }}
              data={stateData.length === 0 ? data : stateData}
              refreshControl={
                <RefreshControl onRefresh={() => onRefreshLocal()} />
              }
              renderItem={({ item }) => renderItem(item)}
              keyExtractor={(item, index) => index.toString()}
            />
          )}
          {!loading && (!data || (data && data.length < 1)) && (
            <View style={styles.dataView}>
              <Text style={styles.dataText}>There are no statements</Text>
            </View>
          )}
        </View>
      ) : (
        <ActivityIndicator
          animating
          color="#000"
          size="large"
          style={{
            padding: 10,
            alignSelf: "center",
            flex: 1,
            backgroundColor: "#fff",
            margin: 20
          }}
        />
      )}
    </View>
  ) : null;
};
// }

export default StatementTable;

// import React from "react";
// import { Text, View } from "native-base";
// import * as Font from "expo-font";
// import {
//   FlatList,
//   AsyncStorage,
//   ActivityIndicator,
//   RefreshControl
// } from "react-native";
// import { FontAwesome } from "@expo/vector-icons"; // AntDesign is comment
// import DatePicker from "react-native-datepicker";
// import { getStatement } from "../../api";

// import styles from "./stylesNatives";
// import DataContainerComponent from "./DataContainer";

// const monthNames = [
//   "Jan",
//   "Feb",
//   "Mar",
//   "Apr",
//   "May",
//   "Jun",
//   "Jul",
//   "Aug",
//   "Sep",
//   "Oct",
//   "Nov",
//   "Dec"
// ];

// let today = new Date();
// let pre = new Date();
// pre.setDate(pre.getDate() - 30);

// console.warn(`pre ${pre}`);
// console.warn(`today ${today}`);
// // ///////////////
// let dd2 = pre.getDate();
// let mm2 = pre.getMonth() + 1; // January is 0!

// const yyyy2 = pre.getFullYear();
// if (dd2 < 10) {
//   dd2 = `0${dd2}`;
// }
// if (mm2 < 10) {
//   mm2 = `0${mm2}`;
// }

// pre = `${dd2} ${monthNames[Number(mm2 - 1)]} ${yyyy2}`;
// // ///////////////
// let dd = today.getDate();
// let mm = today.getMonth() + 1; // January is 0!

// const yyyy = today.getFullYear();
// if (dd < 10) {
//   dd = `0${dd}`;
// }
// if (mm < 10) {
//   mm = `0${mm}`;
// }

// today = `${dd} ${monthNames[Number(mm - 1)]} ${yyyy}`;
// export default class StatementTable extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       fontLoaded: false,
//       dateFrom: pre,
//       dateTo: today,
//       data: [],
//       loading: false
//     };
//   }

//   async UNSAFE_componentWillMount() {
//     await Font.loadAsync({
//       "roboto-regular": require("../../assets/fonts/Roboto-Regular.ttf"),
//       "roboto-bold": require("../../assets/fonts/Roboto-Bold.ttf")
//     });
//     this.setState({ fontLoaded: true });
//   }

//   renderItem(item) {
//     // eslint-disable-next-line prettier/prettier
//     return (
//       <DataContainerComponent item={item} />
//     );
//   }

//   sendDataFun(startDate, endDate) {
//     this.setState({ loading: true });
//     AsyncStorage.getItem("access_token", (err, token) => {
//       AsyncStorage.getItem("company", (err, company) => {
//         AsyncStorage.getItem("user_id", (err, user_id) => {
//           getStatement(token, company, user_id, startDate, endDate)
//             .then(response => {
//               if (response.status === "ok") {
//                 this.setState({ data: response.data, loading: false });
//               } else {
//                 this.setState({ loading: false });
//               }
//             })
//             .catch(err => {
//               this.setState({ loading: false });
//             });
//         });
//       });
//     });
//   }

//   getDateFormat(date) {
//     const date_temp = date.split(" ");
//     index = monthNames.findIndex(x => x === date_temp[1]);
//     index += 1;
//     const comb_date = `${date_temp[2]}/${index}/${date_temp[0]}`;
//     return comb_date;
//   }

//   datePikerFun(text) {
//     return (
//       <DatePicker
//         style={{ width: 136 }}
//         date={text === "from" ? this.state.dateFrom : this.state.dateTo}
//         mode="date"
//         placeholder="select date"
//         format="DD MMM YYYY"
//         minDate="2016 05 01"
//         confirmBtnText="Confirm"
//         cancelBtnText="Cancel"
//         iconComponent={
//           <FontAwesome
//             name="calendar"
//             size={20}
//             color="#ccc"
//             style={{ position: "absolute", left: 10, top: 10 }}
//           />
//           // <AntDesign
//           //     size={26}
//           //     color='gray'
//           //     name='calendar'
//           //     style={{
//           //         position: 'absolute',
//           //         left: 12,
//           //         top: 20,
//           //     }}

//           // />
//         }
//         customStyles={{
//           dateInput: {
//             paddingLeft: 25,
//             height: 40,
//             fontSize: 16,
//             borderRadius: 4,
//             borderWidth: 1,
//             backgroundColor: "#fff",
//             borderColor: "#ccc"
//           },
//           placeholderText: {
//             fontSize: 15
//           },
//           dateText: {
//             fontSize: 15
//           }
//           // ... You can check the source to find the other keys.
//         }}
//         onDateChange={date => {
//           text === "from"
//             ? this.sendDataFun(
//                 this.getDateFormat(date),
//                 this.getDateFormat(this.state.dateTo)
//               )
//             : this.sendDataFun(
//                 this.getDateFormat(this.state.dateFrom),
//                 this.getDateFormat(date)
//               );
//           text === "from"
//             ? this.setState({ dateFrom: date })
//             : this.setState({ dateTo: date });
//         }}
//       />
//     );
//   }

//   onRefresh() {
//     this.setState(
//       {
//         fontLoaded: false,
//         dateFrom: pre,
//         dateTo: today,
//         data: [],
//         loading: false
//       },
//       () => {
//         this.props.onRefresh();
//       }
//     );
//   }

//   renderSeparator = () => (
//     <View style={{ height: 1, width: "100%", backgroundColor: "red" }} />
//   );

//   render() {
//     const { data, loading } = this.props;
//     return data.length > 0 ? (
//       <View style={{ flex: 1 }}>
//         <View
//           style={{
//             flexDirection: "row",
//             backgroundColor: "#eeeeee",
//             padding: 5,
//             height: 80,
//             justifyContent: "space-between",
//             paddingTop: 1
//           }}
//         >
//           <View
//             style={{
//               flexDirection: "column",
//               paddingBottom: 0,
//               paddingTop: 14,
//               paddingLeft: 10
//             }}
//           >
//             <Text
//               style={{
//                 color: "#888",
//                 fontWeight: "600",
//                 fontSize: 12,
//                 paddingBottom: 4
//               }}
//             >
//               FROM:
//             </Text>

//             {this.datePikerFun("from")}
//           </View>

//           {/* /////////////////// */}
//           <View
//             style={{
//               flexDirection: "column",
//               paddingBottom: 0,
//               paddingTop: 14,
//               paddingRight: 10
//             }}
//           >
//             <Text
//               style={{
//                 color: "#888",
//                 fontWeight: "600",
//                 fontSize: 12,
//                 paddingBottom: 4
//               }}
//             >
//               TO:
//             </Text>

//             {this.datePikerFun("to")}
//           </View>
//         </View>
//         <View style={styles.header}>
//           <View style={{ flex: 1, marginRight: 12, flexDirection: "row" }}>
//             <Text style={styles.headerText}>
//               SOURCE
//             </Text>
//           </View>
//           <View
//             style={{
//               flex: 3,
//               flexDirection: "row",
//               justifyContent: "space-around"
//             }}
//           >
//             <Text style={[styles.headerText, { marginRight: 0 }]}>
//               MY SHARE
//             </Text>
//             <Text style={styles.headerText}>
//               RECEIVED
//             </Text>
//             <Text style={styles.headerText}>OWED TO ME </Text>
//           </View>
//         </View>

//         {!this.state.loading ? (
//           <View>
//             {!loading && (data && data.length > 0) && (
//               <FlatList
//                 contentContainerStyle={{
//                   marginBottom: 130,
//                   paddingBottom: 130
//                 }}
//                 data={this.state.data.length === 0 ? data : this.state.data}
//                 refreshControl={
//                   <RefreshControl onRefresh={() => this.onRefresh()} />
//                 }
//                 renderItem={({ item }) => this.renderItem(item)}
//                 keyExtractor={(item, index) => index.toString()}
//               />
//             )}
//             {!loading && (!data || (data && data.length < 1)) && (
//               <View style={styles.dataView}>
//                 <Text style={styles.dataText}>There are no statements</Text>
//               </View>
//             )}
//           </View>
//         ) : (
//           <ActivityIndicator
//             animating
//             color="#000"
//             size="large"
//             style={{
//               padding: 10,
//               alignSelf: "center",
//               flex: 1,
//               backgroundColor: "#fff",
//               margin: 20
//             }}
//           />
//         )}
//       </View>
//     ) : null;
//   }
// }
