import React from "react";
// import { StyleSheet } from "react-native";
// import { View, Text, Body } from "native-base";
import {
  ContainerWhenSection,
  ContentValuesWhenSection,
  Label,
  Values
} from "./styles";

export default class WhenSection extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      when: props.when
    };
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.when !== this.props.when) {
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
      </ContainerWhenSection>
    );
  }
}
