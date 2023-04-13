/* eslint-disable no-unused-expressions */
import React, { useState } from "react";
import { Text, View } from "native-base";
import { AsyncStorage } from "@react-native-async-storage/async-storage";
import {
  ScrollView,
  ActivityIndicator,
  RefreshControl,
  Platform,
  Modal
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import DatePicker from "@react-native-community/datetimepicker";
import { getStatement } from "../../api";

import styles from "./stylesNatives";
import {
  ButtonData,
  ButtonOk,
  ChildModal,
  ContentButtonsOptions,
  ContentModal,
  ForCloseModal,
  TextBtnDate,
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

const StatementTable = ({
  stateData,
  setStateData,
  stateLoading,
  setStateLoading,
  onRefresh,
  dateFrom,
  setDateFrom,
  dateTo,
  setDateTo,
  getPreDate,
  getCurrentDate
}) => {
  const [showDateTo, setShowDateTo] = useState(false);
  const [showDateFrom, setShowDateFrom] = useState(false);

  async function sendDataFun(startDate, endDate) {
    setStateLoading(true);
    try {
      const token = await AsyncStorage.getItem("access_token");
      const company = await AsyncStorage.getItem("company");
      let user = await AsyncStorage.getItem("user");
      user = JSON.parse(user);

      const response = await getStatement(
        token,
        company,
        user.id,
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

    let index = 0;
    monthNames.forEach((x, indexMonth) => {
      if (indexMonth === mmDateFormat) {
        index = indexMonth + 1;
      }
    });

    const combDate = `${yyyyDateFormat}/${
      index < 10 ? `0${index}` : index
    }/${ddDateFormat}`;
    return combDate;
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
              <DatePicker
                style={{ width: 250 }}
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

              <ContentButtonsOptions>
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
                  <TextOk>Close</TextOk>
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
    setDateFrom(getPreDate());
    setDateTo(getCurrentDate());
    setStateData([]);
    setStateLoading(false);

    onRefresh();
  }
  return (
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
              refreshControl={
                <RefreshControl onRefresh={() => onRefreshLocal()} />
              }
            >
              {stateData.map(item => (
                <DataContainerComponent
                  key={`data key ${Math.random()}`}
                  item={item}
                />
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
  );
};

export default StatementTable;
