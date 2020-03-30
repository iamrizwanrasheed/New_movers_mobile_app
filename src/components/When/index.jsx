/* eslint-disable camelcase */
import React, { useEffect, useState } from "react";
// import { StyleSheet } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

import {
  ContainerWhenSection,
  ContentValuesWhenSection,
  Label,
  Values,
  LocationContent,
  LocationTitleContent,
  LocationTitleText
  // LocationInput
} from "./styles";

export default function WhenSection({ when }) {
  const [state_when, set_state_when] = useState({});

  useEffect(() => {
    set_state_when(when);
  }, [when]);

  return (
    <ContainerWhenSection>
      {state_when && state_when.date && state_when.time ? (
        <ContentValuesWhenSection>
          <Label>Date and Time</Label>
          <Values>{`${state_when.date} ${state_when.time}`}</Values>
        </ContentValuesWhenSection>
      ) : null}

      {state_when && state_when.details && state_when.details.time_range ? (
        <ContentValuesWhenSection>
          <Label>Range</Label>
          <Values>{state_when.details.time_range}</Values>
        </ContentValuesWhenSection>
      ) : null}

      {state_when && state_when.note ? (
        <ContentValuesWhenSection>
          <Label>Note</Label>
          <Values>{state_when.note}</Values>
        </ContentValuesWhenSection>
      ) : null}

      <LocationContent>
        <LocationTitleContent>
          <FontAwesome5 name="map-marker-alt" color="gray" size={16} />
          <LocationTitleText>Start Location</LocationTitleText>
        </LocationTitleContent>
      </LocationContent>

      {when &&
      state_when.start_location &&
      state_when.start_location.vacancy_time ? (
        <ContentValuesWhenSection>
          <Label>Vacancy Time</Label>
          <Values>{state_when.start_location.vacancy_time}</Values>
          {/* <LocationInput
              editable={false}
              value={state_when.start_location.vacancy_time}
            /> */}
        </ContentValuesWhenSection>
      ) : null}

      {state_when &&
      state_when.start_location &&
      state_when.start_location.vacancy_elevator_start ? (
        <ContentValuesWhenSection>
          <Label>Elevator Booking Start</Label>
          <Values>{state_when.start_location.vacancy_elevator_start}</Values>

          {/* <LocationInput
              editable={false}
              value={state_when.start_location.vacancy_elevator_start}
            /> */}
        </ContentValuesWhenSection>
      ) : null}

      {state_when &&
      state_when.start_location &&
      state_when.start_location.vacancy_elevator_stop ? (
        <ContentValuesWhenSection>
          <Label>Elevator Booking Stop</Label>
          <Values>{state_when.start_location.vacancy_elevator_stop}</Values>

          {/* <LocationInput
              editable={false}
              value={when.start_location.vacancy_elevator_stop}
            /> */}
        </ContentValuesWhenSection>
      ) : null}

      <LocationContent>
        <LocationTitleContent>
          <FontAwesome5 name="map-marker-alt" color="gray" size={16} />
          <LocationTitleText>Stop Location</LocationTitleText>
        </LocationTitleContent>
      </LocationContent>

      {state_when &&
      state_when.stop_location &&
      state_when.stop_location.possession_time ? (
        <ContentValuesWhenSection>
          <Label>Possession Time</Label>
          <Values>{state_when.stop_location.possession_time}</Values>

          {/* <LocationInput
              editable={false}
              value={state_when.stop_location.possession_time}
            /> */}
        </ContentValuesWhenSection>
      ) : null}

      {state_when &&
      state_when.stop_location &&
      state_when.stop_location.possession_elevator_start ? (
        <ContentValuesWhenSection>
          <Label>Elevator Booking Start</Label>
          <Values>{state_when.stop_location.possession_elevator_start}</Values>

          {/* <LocationInput
              editable={false}
              value={state_when.stop_location.possession_elevator_start}
            /> */}
        </ContentValuesWhenSection>
      ) : null}

      {state_when &&
      state_when.stop_location &&
      state_when.stop_location.possession_elevator_stop ? (
        <ContentValuesWhenSection>
          <Label>Elevator Booking Stop</Label>
          <Values>{state_when.stop_location.possession_elevator_stop}</Values>

          {/* <LocationInput
              editable={false}
              value={state_when.stop_location.possession_elevator_stop}
            /> */}
        </ContentValuesWhenSection>
      ) : null}

      {state_when && state_when.note ? (
        <>
          <LocationContent>
            <LocationTitleContent>
              <FontAwesome5 name="clipboard" color="gray" size={16} />
              <LocationTitleText>Note</LocationTitleText>
            </LocationTitleContent>
          </LocationContent>

          <ContentValuesWhenSection>
            <Label>{state_when.note}</Label>
          </ContentValuesWhenSection>
        </>
      ) : null}
    </ContainerWhenSection>
  );
}
