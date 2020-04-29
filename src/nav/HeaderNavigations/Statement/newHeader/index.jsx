import React from "react";
import { useSelector, useDispatch } from "react-redux";

import { openDriver } from "../../../../actions/Statement/statementAction";

import HeaderStatement from "./header";

const StatementNewHeader = ({ navigation }) => {
  const { driverModalStatus } = useSelector(state => state.statement);

  const dispatch = useDispatch();

  function openModalDriver() {
    dispatch(openDriver(driverModalStatus));
  }

  return (
    <HeaderStatement
      navigation={navigation}
      openModalDriver={openModalDriver}
    />
  );
};

export default StatementNewHeader;
