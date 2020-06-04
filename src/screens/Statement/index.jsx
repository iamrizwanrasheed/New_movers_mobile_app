import React, { useEffect, useState } from "react";
import * as Font from "expo-font";

import { ActivityIndicator, StatusBar } from "react-native";
import { View } from "native-base";

import StatementTable from "../../components/Statement/StatementTable";
import ModalUsers from "../../components/Statement/ModalUsers";

import { getPreDate, getCurrentDate } from "../../utils/statement/utils";

import styles from "./stylesNative";

const robotoRegular = require("../../assets/fonts/Roboto-Regular.ttf");
const robotoBold = require("../../assets/fonts/Roboto-Bold.ttf");

const StatementScreen = ({ fetchStatement, navigation, statement }) => {
  const { navigate } = navigation;

  const [dateFrom, setDateFrom] = useState(getPreDate());
  const [dateTo, setDateTo] = useState(getCurrentDate());
  const [stateLoading, setStateLoading] = useState(false);
  const [stateData, setStateData] = useState(statement.data);

  useEffect(() => {
    setStateData(statement.data);
  }, [statement.data]);

  async function loadFont() {
    await Font.loadAsync({
      "roboto-regular": robotoRegular,
      "roboto-bold": robotoBold
    });

    fetchStatement(navigate);
  }

  useEffect(() => {
    loadFont();
  }, []);

  useEffect(() => {
    setStateLoading(statement.isFetching);
  }, [statement.isFetching]);

  function onRefresh() {
    fetchStatement(navigate);
  }

  if (statement.isFetching) {
    return (
      <ActivityIndicator
        animating
        color="#000"
        size="large"
        style={styles.styleActivity}
      />
    );
  }

  return (
    <View style={styles.contentStatement}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" translucent />
      <StatementTable
        onRefresh={onRefresh}
        stateData={stateData}
        setStateData={setStateData}
        dateFrom={dateFrom}
        setDateFrom={setDateFrom}
        dateTo={dateTo}
        setDateTo={setDateTo}
        stateLoading={stateLoading}
        setStateLoading={setStateLoading}
        getPreDate={getPreDate}
        getCurrentDate={getCurrentDate}
      />
      <ModalUsers
        setDateFrom={setDateFrom}
        setStateData={setStateData}
        getPreDate={getPreDate}
        setDateTo={setDateTo}
        getCurrentDate={getCurrentDate}
        setStateLoading={setStateLoading}
        onRefresh={onRefresh}
      />
    </View>
  );
};

StatementScreen.navigationOptions = () => ({
  headerShown: false
});

export default StatementScreen;
