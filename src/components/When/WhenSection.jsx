import React from "react";
// import { StyleSheet } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

import {
  ContainerWhenSection,
  ContentValuesWhenSection,
  Label,
  Values,
  LocationContent,
  LocationTitleContent,
  LocationTitleText,
  LocationInput
} from "./styles";

export default class WhenSection extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      when: props.when
    };
  }

  UNSAFE_componentWillReceiveProps(nextProps) {
    const { when } = this.props;
    if (nextProps.when !== when) {
      this.setState({
        when: nextProps.when
      });
    }
  }

  render() {
    const { when } = this.state;
    return (
      <ContainerWhenSection>
        {when && when.date && when.time ? (
          <ContentValuesWhenSection>
            <Label>Date and Time</Label>
            <Values>
              {when.date}
              {when.time}
            </Values>
          </ContentValuesWhenSection>
        ) : null}
        {when && when.details && when.details.time_range ? (
          <ContentValuesWhenSection>
            <Label>Range</Label>
            <Values>{when.details.time_range}</Values>
          </ContentValuesWhenSection>
        ) : null}
        {when && when.note ? (
          <ContentValuesWhenSection>
            <Label>Notes</Label>
            <Values>{when.note}</Values>
          </ContentValuesWhenSection>
        ) : null}

        <LocationContent>
          <LocationTitleContent>
            <FontAwesome5 name="map-marker-alt" color="gray" size={16} />
            <LocationTitleText>Start Location</LocationTitleText>
          </LocationTitleContent>
        </LocationContent>

        {when && when.start_location && when.start_location.vacancy_time && (
          <ContentValuesWhenSection>
            <Label>Vacancy Time</Label>
            <LocationInput editable={false}>
              {when.start_location.vacancy_time}
            </LocationInput>
          </ContentValuesWhenSection>
        )}

        {when &&
          when.start_location &&
          when.start_location.vacancy_elevator_start && (
            <ContentValuesWhenSection>
              <Label>Elevator Booking Start</Label>
              <LocationInput editable={false}>
                {when.start_location.vacancy_elevator_start}
              </LocationInput>
            </ContentValuesWhenSection>
          )}

        {when &&
          when.start_location &&
          when.start_location.vacancy_elevator_stop && (
            <ContentValuesWhenSection>
              <Label>Elevator Booking Stop</Label>
              <LocationInput editable={false}>
                {when.start_location.vacancy_elevator_stop}
              </LocationInput>
            </ContentValuesWhenSection>
          )}

        <LocationContent>
          <LocationTitleContent>
            <FontAwesome5 name="map-marker-alt" color="gray" size={16} />
            <LocationTitleText>Stop Location</LocationTitleText>
          </LocationTitleContent>
        </LocationContent>

        {when && when.stop_location && when.stop_location.possession_time && (
          <ContentValuesWhenSection>
            <Label>Possession Time</Label>
            <LocationInput editable={false}>
              {when.stop_location.possession_time}
            </LocationInput>
          </ContentValuesWhenSection>
        )}

        {when &&
          when.stop_location &&
          when.stop_location.possession_elevator_start && (
            <ContentValuesWhenSection>
              <Label>Elevator Booking Start</Label>
              <LocationInput editable={false}>
                {when.stop_location.possession_elevator_start}
              </LocationInput>
            </ContentValuesWhenSection>
          )}

        {when &&
          when.stop_location &&
          when.stop_location.possession_elevator_stop && (
            <ContentValuesWhenSection>
              <Label>Elevator Booking Stop</Label>
              <LocationInput editable={false}>
                {when.stop_location.possession_elevator_stop}
              </LocationInput>
            </ContentValuesWhenSection>
          )}
      </ContainerWhenSection>
    );
  }
}
