import React, { useEffect } from "react";
// import { AsyncStorage } from "react-native";
import { AsyncStorage } from "@react-native-async-storage/async-storage";

import { useSelector, useDispatch } from "react-redux";

import {
  openTrucks,
  changeProfileTruckSchedule
} from "../../../../actions/Schedule/scheduleActions";

import HeaderSchedule from "./header";

const AdminScheduleHeader = ({ navigation }) => {
  const { truckModalStatus, profileInTruck } = useSelector(
    state => state.schedule
  );

  const dispatch = useDispatch();

  async function getTruckHeader() {
    const profile = JSON.parse(await AsyncStorage.getItem("user"));
    dispatch(
      changeProfileTruckSchedule({
        name: profile.name,
        image: profile.avatar
          ? `https://oomovers.bookamove.com/${profile.avatar.url}`
          : ""
      })
    );
  }

  useEffect(() => {
    getTruckHeader();
  }, []);

  function openModalTruck() {
    dispatch(openTrucks(truckModalStatus));
  }

  return (
    <HeaderSchedule
      navigation={navigation}
      openModalTruck={openModalTruck}
      profileInTruck={profileInTruck}
    />
  );
};

export default AdminScheduleHeader;
