import React from "react";

import {
  ContainerHowSection,
  TruckDescription,
  TruckItems,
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

  componentWillReceiveProps(nextProps) {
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
          <TruckDescription>
            <Label>Truck</Label>
            <TagValue>{how.truck.truck.description}</TagValue>
          </TruckDescription>
        ) : null}

        {how && how.truck && how.truck.truck && how.truck.truck.size ? (
          <TruckItems>
            <Label>Truck Size</Label>
            <TagValue>{how.truck.truck.size}</TagValue>
          </TruckItems>
        ) : null}

        {how && how.equipment_note ? (
          <TruckItems>
            <Label>Notes</Label>
            <TagValue>{how.equipment_note}</TagValue>
          </TruckItems>
        ) : null}

        {how && how.truck && how.truck.number_man_id ? (
          <TruckItems>
            <Label>Movers</Label>
            <TagValue>{how.truck.number_man_id}</TagValue>
          </TruckItems>
        ) : null}

        {how && how.truck && how.truck.user && how.truck.user.name ? (
          <TruckItems>
            <Label>Driver</Label>
            <TagValue>{how.truck.user.name}</TagValue>
          </TruckItems>
        ) : null}

        {how && how.truck && how.truck.mover2 && how.truck.mover2.name ? (
          <TruckItems>
            <Label>Helper 1</Label>
            <TagValue>{how.truck.mover2.name}</TagValue>
          </TruckItems>
        ) : null}

        {how && how.truck && how.truck.mover3 && how.truck.mover3.name ? (
          <TruckItems>
            <Label>Helper 2</Label>
            <TagValue>{how.truck.mover3.name}</TagValue>
          </TruckItems>
        ) : null}

        {how && how.truck && how.truck.mover4 && how.truck.mover4.name ? (
          <TruckItems>
            <Label>Helper 3</Label>
            <TagValue>{how.truck.mover4.name}</TagValue>
          </TruckItems>
        ) : null}

        {how && how.truck && how.truck.mover5 && how.truck.mover5.name ? (
          <TruckItems>
            <Label>Helper 4</Label>
            <TagValue>{how.truck.mover5.name}</TagValue>
          </TruckItems>
        ) : null}

        {how && how.truck && how.truck.mover6 && how.truck.mover6.name ? (
          <TruckItems>
            <Label>Helper 5</Label>
            <TagValue>{how.truck.mover6.name}</TagValue>
          </TruckItems>
        ) : null}
      </ContainerHowSection>
    );
  }
}
