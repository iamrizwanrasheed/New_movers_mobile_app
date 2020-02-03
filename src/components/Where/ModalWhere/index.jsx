import React from "react";
import { CheckBox } from "native-base";

import { LoadingDataTouchableOpacity } from "../styles";
import {
  ContentModal,
  ContentTitleModal,
  TitleLoading,
  StartAddressTextModal,
  ContentBuildAndFloor,
  ContentValuesBuildAndFloor,
  LabelBuildAndFloor,
  ValueBuildAndFloor,
  ContentParking,
  ValueParking,
  ContentTruck,
  ContentValuesTruck,
  LabelTruck,
  ValueTruck,
  ContentWheelchair,
  LabelWheelchair,
  ContentCheckbox,
  ContentButtonModal,
  ButtonCloseModal
} from "./styles";

export default function ModalWhere({ whereLocation, toggleCloseModal }) {
  return (
    <ContentModal>
      <ContentTitleModal>
        <TitleLoading>Loading Details</TitleLoading>
        <StartAddressTextModal>
          {whereLocation.start_address}
        </StartAddressTextModal>
      </ContentTitleModal>

      <ContentBuildAndFloor>
        <ContentValuesBuildAndFloor>
          <LabelBuildAndFloor>BUILDING TYPE</LabelBuildAndFloor>
          <ValueBuildAndFloor>{whereLocation.building_type}</ValueBuildAndFloor>
        </ContentValuesBuildAndFloor>

        <ContentValuesBuildAndFloor>
          <LabelBuildAndFloor>FLOOR LEVEL</LabelBuildAndFloor>
          <ValueBuildAndFloor>{whereLocation.floor_level}</ValueBuildAndFloor>
        </ContentValuesBuildAndFloor>
      </ContentBuildAndFloor>

      <ContentParking>
        <LabelBuildAndFloor>PARKING</LabelBuildAndFloor>
        <ValueParking>{whereLocation.parking}</ValueParking>
      </ContentParking>

      <ContentTitleModal>
        <TitleLoading style={{ fontSize: 14 }}>
          Truck To Building Door
        </TitleLoading>
      </ContentTitleModal>

      <ContentTruck>
        <ContentValuesTruck>
          <LabelTruck>STAIRS</LabelTruck>
          <ValueTruck>{whereLocation.stairs_inside}</ValueTruck>
        </ContentValuesTruck>

        <ContentValuesTruck>
          <LabelBuildAndFloor>PACES</LabelBuildAndFloor>
          <ValueBuildAndFloor>
            {whereLocation.stairs_outside}
          </ValueBuildAndFloor>
        </ContentValuesTruck>
      </ContentTruck>

      <ContentWheelchair>
        <LabelWheelchair>WHEELCHAIR ACCESS</LabelWheelchair>
        <ContentCheckbox>
          <CheckBox
            style={{ borderRadius: 5 }}
            checked={whereLocation.wheelchair_access}
            color="#4285f4"
          />
        </ContentCheckbox>
      </ContentWheelchair>

      <ContentTitleModal>
        <TitleLoading style={{ fontSize: 14 }}>
          Building Door To Your Door
        </TitleLoading>
      </ContentTitleModal>

      <ContentTruck>
        <ContentValuesTruck>
          <LabelTruck>STAIRS</LabelTruck>
          <ValueTruck>{whereLocation.paces_inside}</ValueTruck>
        </ContentValuesTruck>

        <ContentValuesTruck>
          <LabelBuildAndFloor>PACES</LabelBuildAndFloor>
          <ValueBuildAndFloor>{whereLocation.paces_outside}</ValueBuildAndFloor>
        </ContentValuesTruck>
      </ContentTruck>

      <ContentWheelchair>
        <LabelWheelchair>ELEVATOR</LabelWheelchair>
        <ContentCheckbox>
          <CheckBox
            style={{ borderRadius: 5 }}
            checked={whereLocation.elevator}
            color="#4285f4"
          />
        </ContentCheckbox>
      </ContentWheelchair>

      <ContentButtonModal>
        <LoadingDataTouchableOpacity onPress={() => toggleCloseModal(-1)}>
          <ButtonCloseModal>Close Details</ButtonCloseModal>
        </LoadingDataTouchableOpacity>
      </ContentButtonModal>
    </ContentModal>
  );
}
