import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import {
  openUserStatement,
  changeProfileUserStatement
} from "../../../actions/Statement/statementAction";

import ModalStatement from "./modal";

const dataFake = [
  {
    image:
      "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc07c463ce0353687a38_Nathillard_Headshot-p-500.jpeg",
    name: "Jack A",
    role: "OPERATION"
  },
  {
    image:
      "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc076a54937f3353bc95_headshotphotos.ca-headshots-ottawa-actor-headshots-ottawa-headshot-photographer-in-ottawa-0225-p-500.jpeg",
    name: "John A",
    role: "OWNER"
  },
  {
    image:
      "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc076a54937f3353bc95_headshotphotos.ca-headshots-ottawa-actor-headshots-ottawa-headshot-photographer-in-ottawa-0225-p-500.jpeg",
    name: "Stepan M",
    role: "OPERATIONS MANAGER"
  },
  {
    image:
      "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc076a54937f3353bc95_headshotphotos.ca-headshots-ottawa-actor-headshots-ottawa-headshot-photographer-in-ottawa-0225-p-500.jpeg",
    name: "Ivan A",
    role: "SALES"
  },
  {
    image:
      "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc06198975053423b7f1_pro-headshots-photography-tips.jpg",
    name: "Lance B",
    role: "SALES"
  },
  {
    image:
      "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc076a54937f3353bc95_headshotphotos.ca-headshots-ottawa-actor-headshots-ottawa-headshot-photographer-in-ottawa-0225-p-500.jpeg",
    name: "Test M",
    role: "OPERATIONS MANAGER"
  },
  {
    image:
      "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc076a54937f3353bc95_headshotphotos.ca-headshots-ottawa-actor-headshots-ottawa-headshot-photographer-in-ottawa-0225-p-500.jpeg",
    name: "Test A",
    role: "SALES"
  },
  {
    image:
      "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc06198975053423b7f1_pro-headshots-photography-tips.jpg",
    name: "Test B",
    role: "SALES"
  }
];

const ModalDriver = ({
  setDateFrom,
  getPreDate,
  setDateTo,
  getCurrentDate,
  setStateData,
  setStateLoading,
  onRefresh
}) => {
  const { userStatementModalStatus } = useSelector(state => state.statement);

  const [modalState, setModalState] = useState(userStatementModalStatus);

  const dispatch = useDispatch();

  useEffect(() => {
    setModalState(userStatementModalStatus);
  }, [userStatementModalStatus]);

  function closeModalDriver() {
    dispatch(openUserStatement(!userStatementModalStatus));
    setModalState(false);
  }

  function onClickProfile(profile) {
    // console.log(profile);
    dispatch(changeProfileUserStatement(profile));
    setDateFrom(getPreDate());
    setDateTo(getCurrentDate());
    setStateData([]);
    setStateLoading(false);

    onRefresh();
  }

  return (
    <ModalStatement
      modalState={modalState}
      closeModalDriver={closeModalDriver}
      profiles={dataFake}
      onClickProfile={onClickProfile}
    />
  );
};

export default ModalDriver;
