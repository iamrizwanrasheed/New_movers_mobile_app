/* eslint-disable camelcase */
import React, { useEffect, useState } from "react";

import {
  ContainerWhatSection,
  ContentValuesWhatSection,
  Label,
  TagValue
} from "./styles";

export default function WhatSection({ what }) {
  const [state_what, set_state_what] = useState({});

  useEffect(() => {
    set_state_what(what);
  }, [what]);

  return (
    <ContainerWhatSection>
      {state_what && state_what.cargo_type ? (
        <ContentValuesWhatSection isFirst>
          <Label>Cargo Type</Label>
          <TagValue>{state_what.cargo_type}</TagValue>
        </ContentValuesWhatSection>
      ) : null}

      {state_what && state_what.descriptor ? (
        <ContentValuesWhatSection>
          <Label>Descriptor</Label>
          <TagValue>{state_what.descriptor}</TagValue>
        </ContentValuesWhatSection>
      ) : null}

      {state_what && state_what.cargo_room ? (
        <ContentValuesWhatSection>
          <Label>#Rooms</Label>
          <TagValue>{state_what.cargo_room}</TagValue>
        </ContentValuesWhatSection>
      ) : null}

      {state_what && state_what.cargo_weight ? (
        <ContentValuesWhatSection>
          <Label>Weight</Label>
          <TagValue>{state_what.cargo_weight}</TagValue>
        </ContentValuesWhatSection>
      ) : null}

      {state_what && state_what.cargo_cubic ? (
        <ContentValuesWhatSection>
          <Label>Volume</Label>
          <TagValue>{state_what.cargo_cubic}</TagValue>
        </ContentValuesWhatSection>
      ) : null}

      {state_what && state_what.cargo_note ? (
        <ContentValuesWhatSection>
          <Label>Notes</Label>
          <TagValue>{state_what.cargo_note}</TagValue>
        </ContentValuesWhatSection>
      ) : null}
    </ContainerWhatSection>
  );
}
