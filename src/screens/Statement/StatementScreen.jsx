import React, { useEffect } from "react";
import * as Font from "expo-font";
import { Text, View } from "native-base";

import { StatusBar, ActivityIndicator, Platform } from "react-native";

import StatementTable from "../../components/Statement/StatementTable";

import styles from "./stylesNative";

const robotoRegular = require("../../assets/fonts/Roboto-Regular.ttf");
const robotoBold = require("../../assets/fonts/Roboto-Bold.ttf");

const StatementScreen = ({ fetchStatement, navigation, statement }) => {
  const { navigate } = navigation;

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

  if (statement.data.length === 0 && statement.isFetching) {
    return (
      <View style={styles.contentNotFound}>
        <Text style={styles.textNotFound}>No data found </Text>
      </View>
    );
  }

  return (
    <View style={styles.contentStatement}>
      <StatusBar
        barStyle={Platform.OS === "ios" ? "default" : "dark-content"}
      />
      <StatementTable
        onRefresh={onRefresh}
        data={statement.data}
        loading={statement.isFetching}
      />
    </View>
  );
};

// /////////////////////////////////////////////////
StatementScreen.navigationOptions = () => ({
  headerShown: false
});

export default StatementScreen;
