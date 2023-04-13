import React, { useEffect } from "react";
// import { AsyncStorage } from "react-native";
import { AsyncStorage } from "@react-native-async-storage/async-storage";
import { useSelector, useDispatch } from "react-redux";

import {
  openUserStatement,
  changeProfileUserStatement
} from "../../../../actions/Statement/statementAction";

import HeaderStatement from "./header";

const AdminStatementHeader = ({ navigation }) => {
  const { userStatementModalStatus, profileInStatement } = useSelector(
    state => state.statement
  );

  const dispatch = useDispatch();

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

  function openModalUser() {
    dispatch(openUserStatement(userStatementModalStatus));
  }

  return (
    <HeaderStatement
      navigation={navigation}
      openModalUser={openModalUser}
      profileInStatement={profileInStatement}
    />
  );
};

export default AdminStatementHeader;
