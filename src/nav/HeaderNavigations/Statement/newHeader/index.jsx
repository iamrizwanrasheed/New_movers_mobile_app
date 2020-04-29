import React, { useEffect } from "react";
import { AsyncStorage } from "react-native";
import { useSelector, useDispatch } from "react-redux";

import {
  openUserStatement,
  changeProfileUserStatement
} from "../../../../actions/Statement/statementAction";

import HeaderStatement from "./header";

const StatementNewHeader = ({ navigation }) => {
  const { userStatementModalStatus, profileInStatement } = useSelector(
    state => state.statement
  );

  async function getUserStatementHeader() {
    const profile = JSON.parse(await AsyncStorage.getItem("user"));
    dispatch(
      changeProfileUserStatement({
        name: profile.name,
        image: profile.avatar
          ? `https://oomovers.bookamove.com/${profile.avatar.url}`
          : ""
      })
    );
  }

  useEffect(() => {
    getUserStatementHeader();
  }, []);

  const dispatch = useDispatch();

  function openModalDriver() {
    dispatch(openUserStatement(userStatementModalStatus));
  }

  return (
    <HeaderStatement
      navigation={navigation}
      openModalDriver={openModalDriver}
      profileInStatement={profileInStatement}
    />
  );
};

export default StatementNewHeader;
