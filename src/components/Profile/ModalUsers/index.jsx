import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import {
  openModalProfileAction,
  changeProfile
} from "../../../actions/Profile/profileAction";

import ModalProfile from "./modal";

const ModalUsers = ({ setStateLoading }) => {
  const {
    currentProfileData,
    profiles,
    profileSelected,
    openModalProfile
  } = useSelector(state => state.profile);

  const [modalState, setModalState] = useState(openModalProfile);

  const dispatch = useDispatch();

  useEffect(() => {
    setModalState(openModalProfile);
  }, [openModalProfile]);

  function closeModalUser() {
    dispatch(openModalProfileAction(false));
    setModalState(false);
  }

  function onClickProfile(profile) {
    dispatch(changeProfile(profile));
    setStateLoading(false);
  }

  return (
    <ModalProfile
      closeModalUser={closeModalUser}
      currentProfile={currentProfileData}
      modalState={modalState}
      onClickProfile={onClickProfile}
      profiles={profiles}
      profileSelected={profileSelected}
    />
  );
};

export default ModalUsers;
