import React from "react";

import {
  ContainerHowSection,
  ContentValuesHowSection,
  Label,
  TagValue
} from "./styles";

export default class HowSection extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      how: props.how
    };
  }

  UNSAFE_componentWillReceiveProps(nextProps) {
    if (nextProps.how !== this.props.how) {
      this.setState({
        how: nextProps.how
      });
    }
  }

  render() {
    const { how } = this.state;
    return (
      <ContainerHowSection>
        {how && how.truck && how.truck.truck && how.truck.truck.description ? (
          <ContentValuesHowSection isFirst>
            <Label>Truck</Label>
            <TagValue>{how.truck.truck.description}</TagValue>
          </ContentValuesHowSection>
        ) : null}

        {how && how.truck && how.truck.truck && how.truck.truck.size ? (
          <ContentValuesHowSection>
            <Label>Truck Size</Label>
            <TagValue>{how.truck.truck.size}</TagValue>
          </ContentValuesHowSection>
        ) : null}

        {how && how.equipment_note ? (
          <ContentValuesHowSection>
            <Label>Notes</Label>
            <TagValue>{how.equipment_note}</TagValue>
          </ContentValuesHowSection>
        ) : null}

        {how && how.truck && how.truck.number_man_id ? (
          <ContentValuesHowSection>
            <Label>Movers</Label>
            <TagValue>{how.truck.number_man_id}</TagValue>
          </ContentValuesHowSection>
        ) : null}

        {how && how.truck && how.truck.user && how.truck.user.name ? (
          <ContentValuesHowSection>
            <Label>Driver</Label>
            <TagValue>{how.truck.user.name}</TagValue>
          </ContentValuesHowSection>
        ) : null}

        {how && how.truck && how.truck.mover2 && how.truck.mover2.name ? (
          <ContentValuesHowSection>
            <Label>Helper 1</Label>
            <TagValue>{how.truck.mover2.name}</TagValue>
          </ContentValuesHowSection>
        ) : null}

        {how && how.truck && how.truck.mover3 && how.truck.mover3.name ? (
          <ContentValuesHowSection>
            <Label>Helper 2</Label>
            <TagValue>{how.truck.mover3.name}</TagValue>
          </ContentValuesHowSection>
        ) : null}

        {how && how.truck && how.truck.mover4 && how.truck.mover4.name ? (
          <ContentValuesHowSection>
            <Label>Helper 3</Label>
            <TagValue>{how.truck.mover4.name}</TagValue>
          </ContentValuesHowSection>
        ) : null}

        {how && how.truck && how.truck.mover5 && how.truck.mover5.name ? (
          <ContentValuesHowSection>
            <Label>Helper 4</Label>
            <TagValue>{how.truck.mover5.name}</TagValue>
          </ContentValuesHowSection>
        ) : null}

        {how && how.truck && how.truck.mover6 && how.truck.mover6.name ? (
          <ContentValuesHowSection>
            <Label>Helper 5</Label>
            <TagValue>{how.truck.mover6.name}</TagValue>
          </ContentValuesHowSection>
        ) : null}
      </ContainerHowSection>
    );
  }
}
