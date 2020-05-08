import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import {
  changeProfile,
  // loadingProfileAction,
  openModalProfileAction
} from "../../../actions/Profile/profileAction";

import ModalProfile from "./modal";

const ModalUsers = ({ setStateLoading }) => {
  //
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
    setStateLoading(true);
    // dispatch(loadingProfileAction(true));
    setTimeout(() => {
      dispatch(changeProfile(profile));
      setStateLoading(false);
    }, 500);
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
