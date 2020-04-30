import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import {
  openTrucks,
  changeProfileTruckSchedule,
  scheduleAvailableAction
} from "../../../actions/Schedule/scheduleActions";

import ModalSchedule from "./modal";

const dataFake = [
  {
    image:
      "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc07c463ce0353687a38_Nathillard_Headshot-p-500.jpeg",
    name: "Truck 1",
    role: "VANCOUVER"
  },
  {
    image:
      "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc076a54937f3353bc95_headshotphotos.ca-headshots-ottawa-actor-headshots-ottawa-headshot-photographer-in-ottawa-0225-p-500.jpeg",
    name: "Truck 2",
    role: "VANCOUVER"
  },
  {
    image:
      "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc076a54937f3353bc95_headshotphotos.ca-headshots-ottawa-actor-headshots-ottawa-headshot-photographer-in-ottawa-0225-p-500.jpeg",
    name: "Truck 3",
    role: "VANCOUVER"
  },
  {
    image:
      "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc076a54937f3353bc95_headshotphotos.ca-headshots-ottawa-actor-headshots-ottawa-headshot-photographer-in-ottawa-0225-p-500.jpeg",
    name: "Truck 4",
    role: "VANCOUVER"
  },
  {
    image:
      "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc06198975053423b7f1_pro-headshots-photography-tips.jpg",
    name: "Truck 5",
    role: "VANCOUVER"
  },
  {
    image:
      "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc076a54937f3353bc95_headshotphotos.ca-headshots-ottawa-actor-headshots-ottawa-headshot-photographer-in-ottawa-0225-p-500.jpeg",
    name: "Truck 6",
    role: "VANCOUVERS MANAGER"
  },
  {
    image:
      "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc076a54937f3353bc95_headshotphotos.ca-headshots-ottawa-actor-headshots-ottawa-headshot-photographer-in-ottawa-0225-p-500.jpeg",
    name: "Truck 7",
    role: "VANCOUVER"
  },
  {
    image:
      "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc06198975053423b7f1_pro-headshots-photography-tips.jpg",
    name: "Truck 8",
    role: "VANCOUVER"
  }
];

const ModalTrucks = () => {
  const { truckModalStatus } = useSelector(state => state.schedule);

  const [modalState, setModalState] = useState(truckModalStatus);

  const dispatch = useDispatch();

  useEffect(() => {
    setModalState(truckModalStatus);
  }, [truckModalStatus]);

  function closeModalTruck() {
    dispatch(openTrucks(!truckModalStatus));
    setModalState(false);
  }

  function onClickProfile(profile) {
    dispatch(changeProfileTruckSchedule(profile));
    dispatch(scheduleAvailableAction());
    setModalState(false);
  }

  return (
    <ModalSchedule
      modalState={modalState}
      closeModalTruck={closeModalTruck}
      profiles={dataFake}
      onClickProfile={onClickProfile}
    />
  );
};

export default ModalTrucks;
