import React, { useEffect } from "react"; //  useState
import * as Font from "expo-font";
import { Text, View } from "native-base";

import { StatusBar, ActivityIndicator } from "react-native";

import StatementTable from "../../components/Statement/StatementTable";
import styles from "./stylesNatives";

const RobotoRegular = require("../../assets/fonts/Roboto-Regular.ttf");
const RobotoBold = require("../../assets/fonts/Roboto-Bold.ttf");

const StatementScreen = ({
  navigation,
  statement,
  fetchStatement,
  dispatch
}) => {
  // const [fontLoaded, setFontLoaded] = useState(false);
  // const [loading, setLoading] = useState(true);

  async function loadFont() {
    await Font.loadAsync({
      "roboto-regular": RobotoRegular,
      "roboto-bold": RobotoBold
    });
    // setFontLoaded(true);

    const { navigate } = navigation;
    dispatch(fetchStatement(navigate));
  }

  useEffect(() => {
    loadFont();
  }, []);

  function onRefresh(navigate) {
    dispatch(fetchStatement(navigate));
  }

  const { navigate } = navigation;

  if (statement.isFetching) {
    return (
      <ActivityIndicator
        animating
        color="#000"
        size="large"
        style={styles.activition}
      />
    );
  }

  if (statement.data.length === 0 && statement.isFetching) {
    return (
      <View style={styles.notFound}>
        <Text style={{ fontSize: 18 }}>No data found </Text>
      </View>
    );
  }

  return (
    <View style={styles.statementContent}>
      <StatusBar barStyle="default" />
      <StatementTable
        data={statement.data}
        loading={statement.isFetching}
        onRefresh={() => onRefresh(navigate)}
      />
      <StatementTable
        onRefresh={() => onRefresh(navigate)}
        data={fetchStatement}
        loading={statement.isFetching}
      />
    </View>
  );
};

export default StatementScreen;
