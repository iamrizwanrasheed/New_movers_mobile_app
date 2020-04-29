import React from "react";
import { useSelector, useDispatch } from "react-redux";

import { openUserStatement } from "../../../../actions/Statement/statementAction";

import HeaderStatement from "./header";

const StatementNewHeader = ({ navigation }) => {
  const { userStatementModalStatus, profileInStatement } = useSelector(
    state => state.statement
  );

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
