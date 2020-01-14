import React from "react";

import { ContainerWhatSection, ContentValues, Label, TagValue } from "./styles";

export default class WhatSection extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      what: props.what
    };
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.what !== this.props.what) {
      this.setState({
        what: nextProps.what
      });
    }
  }

  render() {
    const { what } = this.state;
    return (
      <ContainerWhatSection>
        {what && what.cargo_type ? (
          <ContentValues isFirst>
            <Label>Cargo Type</Label>
            <TagValue>{what.cargo_type}</TagValue>
          </ContentValues>
        ) : null}

        {what && what.descriptor ? (
          <ContentValues>
            <Label>Descriptor</Label>
            <TagValue>{what.descriptor}</TagValue>
          </ContentValues>
        ) : null}

        {what && what.cargo_room ? (
          <ContentValues>
            <Label>#Rooms</Label>
            <TagValue>{what.cargo_room}</TagValue>
          </ContentValues>
        ) : null}

        {what && what.cargo_weight ? (
          <ContentValues>
            <Label>Weight</Label>
            <TagValue>{what.cargo_weight}</TagValue>
          </ContentValues>
        ) : null}

        {what && what.cargo_cubic ? (
          <ContentValues>
            <Label>Volume</Label>
            <TagValue>{what.cargo_cubic}</TagValue>
          </ContentValues>
        ) : null}

        {what && what.cargo_note ? (
          <ContentValues>
            <Label>Notes</Label>
            <TagValue>{what.cargo_note}</TagValue>
          </ContentValues>
        ) : null}
      </ContainerWhatSection>
    );
  }
}
