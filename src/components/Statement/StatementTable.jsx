/* eslint-disable react/no-array-index-key */
/* eslint-disable no-unused-expressions */
/* eslint-disable camelcase */
import React, { useEffect, useState } from "react";
import { Text, View } from "native-base";
// import * as Font from "expo-font";
import {
  ScrollView,
  AsyncStorage,
  ActivityIndicator,
  RefreshControl,
  DatePickerIOS,
  Platform,
  Modal
} from "react-native";
import { FontAwesome } from "@expo/vector-icons"; // AntDesign is comment
// import DatePicker from "react-native-datepicker";
import DatePicker from "@react-native-community/datetimepicker";
import { getStatement } from "../../api";

import styles from "./stylesNatives";
import {
  ButtonData,
  TextBtnDate,
  ContentModal,
  ChildModal,
  ForCloseModal,
  /** */
  ContentButtonsOptions,
  ButtonCancel,
  TextCancel,
  ButtonOk,
  TextOk
} from "./styles";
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

const getPreDate = () => {
  const d = new Date();

  const yyyy = d.getFullYear();

  return new Date(yyyy, 0, 1);
};

const getCurrentDate = () => {
  const d = new Date();

  let dd = d.getDate();
  let mm = d.getMonth(); // January is 0!
  const yyyy = d.getFullYear();
  if (dd < 10) {
    dd = `0${dd}`;
  }
  if (mm < 10) {
    mm = `0${mm}`;
  }
  return new Date(yyyy, mm, dd);
};

const StatementTable = ({ data, loading, onRefresh }) => {
  const [showDateTo, setShowDateTo] = useState(false);
  const [showDateFrom, setShowDateFrom] = useState(false);

  // const [fontLoaded, setFontLoaded] = useState(false);
  const [dateFrom, setDateFrom] = useState(getPreDate());
  const [dateTo, setDateTo] = useState(getCurrentDate());
  const [stateData, setStateData] = useState([]);
  const [stateLoading, setStateLoading] = useState(false);

  useEffect(() => {
    setStateData(data);
  }, [data]);

  useEffect(() => {
    setStateLoading(loading);
  }, [loading]);

  async function sendDataFun(startDate, endDate) {
    setStateLoading(true);
    try {
      const token = await AsyncStorage.getItem("access_token");
      const company = await AsyncStorage.getItem("company");
      const user_id = await AsyncStorage.getItem("user_id");

      const response = await getStatement(
        token,
        company,
        user_id,
        startDate,
        endDate
      );

      if (response.status === "ok") {
        setStateData(response.data);
        setStateLoading(false);
      } else {
        setStateLoading(false);
      }
    } catch (err) {
      setStateLoading(false);
    }
  }

  function getDateFormat(date) {
    let ddDateFormat = date.getDate();
    const mmDateFormat = date.getMonth();
    const yyyyDateFormat = date.getFullYear();
    if (ddDateFormat < 10) {
      ddDateFormat = `0${ddDateFormat}`;
    }
    // const date_temp = date.split(" ");
    let index = 0;
    monthNames.forEach((x, indexMonth) => {
      if (indexMonth === mmDateFormat) {
        index = indexMonth + 1;
      }
    });

    const comb_date = `${yyyyDateFormat}/${
      index < 10 ? `0${index}` : index
    }/${ddDateFormat}`;
    return comb_date;
  }

  function convertDateToShow(date) {
    let ddConvertDate = date.getDate();
    const mmConvertDate = date.getMonth();

    const yyyyConvertDate = date.getFullYear();
    if (ddConvertDate < 10) {
      ddConvertDate = `0${ddConvertDate}`;
    }

    return `${ddConvertDate} ${
      monthNames[Number(mmConvertDate)]
    } ${yyyyConvertDate}`;
  }

  function closeModal() {
    setShowDateFrom(false);
    setShowDateTo(false);
  }

  function datePikerFun(text) {
    if (Platform.OS === "ios") {
      return (
        <Modal
          visible={text === "from" ? showDateFrom : showDateTo}
          animationType="fade"
          transparent
        >
          <ContentModal>
            <ForCloseModal onPress={() => closeModal()}>
              <View />
            </ForCloseModal>
            <ChildModal>
              <DatePickerIOS
                mode="date"
                style={{ width: 160 }}
                date={text === "from" ? dateFrom : dateTo}
                onDateChange={date => {
                  text === "from"
                    ? sendDataFun(getDateFormat(date), getDateFormat(dateTo))
                    : sendDataFun(getDateFormat(dateFrom), getDateFormat(date));
                  text === "from" ? setDateFrom(date) : setDateTo(date);
                }}
                minimumDate={new Date(2016, 4, 0)}
              />
              <ContentButtonsOptions>
                <ButtonCancel
                  style={
                    Platform.OS === "ios"
                      ? {
                          shadowOpacity: 0.3,
                          shadowRadius: 3,
                          shadowOffset: {
                            height: 0,
                            width: 0
                          }
                        }
                      : { elevation: 5 }
                  }
                  onPress={() => closeModal()}
                >
                  <TextCancel>Cancel</TextCancel>
                </ButtonCancel>

                <ButtonOk
                  style={
                    Platform.OS === "ios"
                      ? {
                          shadowOpacity: 0.3,
                          shadowRadius: 3,
                          shadowOffset: {
                            height: 0,
                            width: 0
                          }
                        }
                      : { elevation: 5 }
                  }
                  onPress={() => closeModal()}
                >
                  <TextOk>Accept</TextOk>
                </ButtonOk>
              </ContentButtonsOptions>
            </ChildModal>
          </ContentModal>
        </Modal>
      );
    }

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
        onChange={(event, date) => {
          closeModal();
          text === "from"
            ? sendDataFun(getDateFormat(date), getDateFormat(dateTo))
            : sendDataFun(getDateFormat(dateFrom), getDateFormat(date));
          text === "from" ? setDateFrom(date) : setDateTo(date);
        }}
      />
    );
  }

  function onRefreshLocal() {
    // setFontLoaded(false);
    setDateFrom(getPreDate());
    setDateTo(getCurrentDate());
    setStateData([]);
    setStateLoading(false);

    onRefresh();
  }

  return stateData.length > 0 ? (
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
          {!stateLoading && stateData && stateData.length > 0 ? (
            <ScrollView
              contentContainerStyle={{
                marginBottom: 130,
                paddingBottom: 130
              }}
              // data={stateData}
              refreshControl={
                <RefreshControl onRefresh={() => onRefreshLocal()} />
              }
              //   renderItem={({ item }) => renderItem(item)}
              //   keyExtractor={(item, index) => index.toString()}
            >
              {stateData.map((item, index) => (
                <DataContainerComponent key={index} item={item} />
              ))}
            </ScrollView>
          ) : null}

          {!stateLoading &&
            (!stateData || (stateData && stateData.length < 1)) && (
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

export default StatementTable;
