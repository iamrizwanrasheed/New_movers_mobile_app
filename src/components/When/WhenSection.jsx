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

        {/*
        
        this will be commented until the backend returns the data

        <LocationContent>
          <LocationTitleContent>
            <FontAwesome5 name="map-marker-alt" color="gray" size={16} />
            <LocationTitleText>Start Location</LocationTitleText>
          </LocationTitleContent>
        </LocationContent>

        <ContentValuesWhenSection>
          <Label>Vacancy Time</Label>
          <LocationInput editable={false}>23:49</LocationInput>
        </ContentValuesWhenSection>

        <ContentValuesWhenSection>
          <Label>Elevator Booking Start</Label>
          <LocationInput editable={false}>11:49</LocationInput>
        </ContentValuesWhenSection>

        <ContentValuesWhenSection>
          <Label>Elevator Booking Stop</Label>
          <LocationInput editable={false}>22:49</LocationInput>
        </ContentValuesWhenSection>

        <LocationContent>
          <LocationTitleContent>
            <FontAwesome5 name="map-marker-alt" color="gray" size={16} />
            <LocationTitleText>Stop Location</LocationTitleText>
          </LocationTitleContent>
        </LocationContent>

        <ContentValuesWhenSection>
          <Label>Possession Time</Label>
          <LocationInput editable={false}>15:49</LocationInput>
        </ContentValuesWhenSection>

        <ContentValuesWhenSection>
          <Label>Elevator Booking Start</Label>
          <LocationInput editable={false}>21:49</LocationInput>
        </ContentValuesWhenSection>

        <ContentValuesWhenSection>
          <Label>Elevator Booking Stop</Label>
          <LocationInput editable={false}>15:49</LocationInput>
        </ContentValuesWhenSection> */}
      </ContainerWhenSection>
    );
  }
}
