import React from "react";
import { CheckBox } from "native-base";
import { ScrollView } from "react-native";

import { LoadingDataTouchableOpacity, TextForButtonBlue } from "../styles";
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
  // ContentWheelchair,
  // LabelWheelchair,
  // ContentCheckbox,
  ContentButtonModal,
  NotesContent
  // ButtonCloseModal
} from "./styles";

export default function ModalWhere({ whereLocation, toggleCloseModal }) {
  return (
    <ContentModal>
      <ContentTitleModal>
        <TitleLoading>Loading Details</TitleLoading>

        {whereLocation && whereLocation.start_address ? (
          <StartAddressTextModal>
            {whereLocation.start_address}
          </StartAddressTextModal>
        ) : null}
      </ContentTitleModal>

      <ContentBuildAndFloor>
        <ContentValuesBuildAndFloor>
          <LabelBuildAndFloor>BUILDING TYPE</LabelBuildAndFloor>
          <ValueBuildAndFloor
            editable={false}
            value={whereLocation.building_type}
          />
        </ContentValuesBuildAndFloor>

        <ContentValuesBuildAndFloor>
          <LabelBuildAndFloor>FLOOR LEVEL</LabelBuildAndFloor>
          <ValueBuildAndFloor
            editable={false}
            value={whereLocation.floor_level}
          />
        </ContentValuesBuildAndFloor>
      </ContentBuildAndFloor>

      <ContentParking>
        <LabelBuildAndFloor>PARKING</LabelBuildAndFloor>
        <ValueParking ditable={false} value={whereLocation.parking} />
      </ContentParking>

      <ContentTitleModal>
        <TitleLoading style={{ fontSize: 16 }}>
          Truck To Building Door
        </TitleLoading>
      </ContentTitleModal>

      <ContentTruck>
        <ContentValuesTruck>
          <LabelTruck>STAIRS</LabelTruck>
          <ValueTruck ditable={false} value={whereLocation.stairs_inside} />
        </ContentValuesTruck>

        <ContentValuesTruck>
          <LabelBuildAndFloor>PACES</LabelBuildAndFloor>
          <ValueBuildAndFloor
            editable={false}
            value={whereLocation.stairs_outside}
          />
        </ContentValuesTruck>

        <ContentValuesTruck style={{ width: "35%" }}>
          <LabelBuildAndFloor>WHEELCHAIR ACCESS</LabelBuildAndFloor>
          <CheckBox
            style={{ borderRadius: 5 }}
            checked={whereLocation.wheelchair_access}
            color="#4285f4"
          />
        </ContentValuesTruck>
      </ContentTruck>

      <ContentTitleModal>
        <TitleLoading style={{ fontSize: 16 }}>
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
          <ValueBuildAndFloor
            editable={false}
            value={whereLocation.paces_outside}
          />
        </ContentValuesTruck>

        <ContentValuesTruck>
          <LabelBuildAndFloor>ELEVATOR</LabelBuildAndFloor>
          <CheckBox
            style={{ borderRadius: 5 }}
            checked={whereLocation.elevator}
            color="#4285f4"
          />
        </ContentValuesTruck>
      </ContentTruck>

      <ContentParking>
        <LabelBuildAndFloor>Notes</LabelBuildAndFloor>
        <ScrollView
          style={{
            color: "#4c4c4c",
            borderColor: "gray",
            borderRadius: 5,
            borderWidth: 0.5,
            maxHeight: 70,
            paddingLeft: 5,
            paddingRight: 5
          }}
        >
          <NotesContent>{whereLocation.loading_detail}</NotesContent>
        </ScrollView>
        {/* <ValueParking ditable={false} value={whereLocation.loading_detail} /> */}
      </ContentParking>

      <ContentButtonModal>
        <LoadingDataTouchableOpacity onPress={() => toggleCloseModal(-1)}>
          <TextForButtonBlue>Done</TextForButtonBlue>
        </LoadingDataTouchableOpacity>
      </ContentButtonModal>
    </ContentModal>
  );
}
