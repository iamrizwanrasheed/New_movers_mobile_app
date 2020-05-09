import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import {
  openTrucks,
  changeProfileTruckSchedule,
  scheduleAvailableAction
} from "../../../actions/Schedule/scheduleActions";

import ModalSchedule from "./modal";

const ModalTrucks = () => {
  const {
    profilesMovers,
    profilesStaff,
    profilesTruck,
    truckModalStatus,
    typesProfiles
  } = useSelector(state => state.schedule);

  const [modalState, setModalState] = useState(truckModalStatus);
  const [typeProfileSelected, setTypeProfileSelected] = useState("");
  const [titleSelected, setTitleSelected] = useState("Change Schedule");

  const dispatch = useDispatch();

  function onClickTypeProfile(nameProfileSelected) {
    setTypeProfileSelected(nameProfileSelected);
    setTitleSelected(`Change ${nameProfileSelected}`);
  }

  useEffect(() => {
    setModalState(truckModalStatus);
  }, [truckModalStatus]);

  function closeModalTruck() {
    dispatch(openTrucks(!truckModalStatus));
    setModalState(false);
    setTypeProfileSelected("");
  }

  function onClickProfile(profile) {
    dispatch(changeProfileTruckSchedule(profile));
    dispatch(scheduleAvailableAction());
    setModalState(false);
    setTypeProfileSelected("");
  }

  return (
    <ModalSchedule
      closeModalTruck={closeModalTruck}
      modalState={modalState}
      onClickProfile={onClickProfile}
      onClickTypeProfile={onClickTypeProfile}
      profilesMovers={profilesMovers}
      profilesStaff={profilesStaff}
      profilesTruck={profilesTruck}
      titleSelected={titleSelected}
      typesProfiles={typesProfiles}
      typeProfileSelected={typeProfileSelected}
    />
  );
};

export default ModalTrucks;
