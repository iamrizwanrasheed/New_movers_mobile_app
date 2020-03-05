/* eslint-disable camelcase */
import React, { useEffect, useState } from "react";

import {
  ContainerHowSection,
  ContentValuesHowSection,
  Label,
  TagValue
} from "./styles";

export default function HowSection({ how }) {
  const [state_how, set_state_how] = useState({});

  useEffect(() => {
    set_state_how(how);
  }, [how]);

  return (
    <ContainerHowSection>
      {state_how &&
      state_how.truck &&
      state_how.truck.truck &&
      state_how.truck.truck.description ? (
        <ContentValuesHowSection isFirst>
          <Label>Truck</Label>
          <TagValue>{state_how.truck.truck.description}</TagValue>
        </ContentValuesHowSection>
      ) : null}

      {state_how &&
      state_how.truck &&
      state_how.truck.truck &&
      state_how.truck.truck.size ? (
        <ContentValuesHowSection>
          <Label>Truck Size</Label>
          <TagValue>{state_how.truck.truck.size}</TagValue>
        </ContentValuesHowSection>
      ) : null}

      {state_how && state_how.equipment_note ? (
        <ContentValuesHowSection>
          <Label>Notes</Label>
          <TagValue>{state_how.equipment_note}</TagValue>
        </ContentValuesHowSection>
      ) : null}

      {state_how && state_how.truck && state_how.truck.number_man_id ? (
        <ContentValuesHowSection>
          <Label>Movers</Label>
          <TagValue>{state_how.truck.number_man_id}</TagValue>
        </ContentValuesHowSection>
      ) : null}

      {how &&
      state_how.truck &&
      state_how.truck.user &&
      state_how.truck.user.name ? (
        <ContentValuesHowSection>
          <Label>Driver</Label>
          <TagValue>{state_how.truck.user.name}</TagValue>
        </ContentValuesHowSection>
      ) : null}

      {state_how &&
      state_how.truck &&
      state_how.truck.mover2 &&
      state_how.truck.mover2.name ? (
        <ContentValuesHowSection>
          <Label>Helper 1</Label>
          <TagValue>{state_how.truck.mover2.name}</TagValue>
        </ContentValuesHowSection>
      ) : null}

      {state_how &&
      state_how.truck &&
      state_how.truck.mover3 &&
      state_how.truck.mover3.name ? (
        <ContentValuesHowSection>
          <Label>Helper 2</Label>
          <TagValue>{state_how.truck.mover3.name}</TagValue>
        </ContentValuesHowSection>
      ) : null}

      {state_how &&
      state_how.truck &&
      state_how.truck.mover4 &&
      state_how.truck.mover4.name ? (
        <ContentValuesHowSection>
          <Label>Helper 3</Label>
          <TagValue>{state_how.truck.mover4.name}</TagValue>
        </ContentValuesHowSection>
      ) : null}

      {state_how &&
      state_how.truck &&
      state_how.truck.mover5 &&
      state_how.truck.mover5.name ? (
        <ContentValuesHowSection>
          <Label>Helper 4</Label>
          <TagValue>{state_how.truck.mover5.name}</TagValue>
        </ContentValuesHowSection>
      ) : null}

      {state_how &&
      state_how.truck &&
      state_how.truck.mover6 &&
      state_how.truck.mover6.name ? (
        <ContentValuesHowSection>
          <Label>Helper 5</Label>
          <TagValue>{state_how.truck.mover6.name}</TagValue>
        </ContentValuesHowSection>
      ) : null}
    </ContainerHowSection>
  );
}

// export default class HowSection extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       how: props.how
//     };
//   }

//   UNSAFE_componentWillReceiveProps(nextProps) {
//     if (nextProps.how !== this.props.how) {
//       this.setState({
//         how: nextProps.how
//       });
//     }
//   }

//   render() {
//     const { how } = this.state;
//     return (
//       <ContainerHowSection>
//         {how && how.truck && how.truck.truck && how.truck.truck.description ? (
//           <ContentValuesHowSection isFirst>
//             <Label>Truck</Label>
//             <TagValue>{how.truck.truck.description}</TagValue>
//           </ContentValuesHowSection>
//         ) : null}

//         {how && how.truck && how.truck.truck && how.truck.truck.size ? (
//           <ContentValuesHowSection>
//             <Label>Truck Size</Label>
//             <TagValue>{how.truck.truck.size}</TagValue>
//           </ContentValuesHowSection>
//         ) : null}

//         {how && how.equipment_note ? (
//           <ContentValuesHowSection>
//             <Label>Notes</Label>
//             <TagValue>{how.equipment_note}</TagValue>
//           </ContentValuesHowSection>
//         ) : null}

//         {how && how.truck && how.truck.number_man_id ? (
//           <ContentValuesHowSection>
//             <Label>Movers</Label>
//             <TagValue>{how.truck.number_man_id}</TagValue>
//           </ContentValuesHowSection>
//         ) : null}

//         {how && how.truck && how.truck.user && how.truck.user.name ? (
//           <ContentValuesHowSection>
//             <Label>Driver</Label>
//             <TagValue>{how.truck.user.name}</TagValue>
//           </ContentValuesHowSection>
//         ) : null}

//         {how && how.truck && how.truck.mover2 && how.truck.mover2.name ? (
//           <ContentValuesHowSection>
//             <Label>Helper 1</Label>
//             <TagValue>{how.truck.mover2.name}</TagValue>
//           </ContentValuesHowSection>
//         ) : null}

//         {how && how.truck && how.truck.mover3 && how.truck.mover3.name ? (
//           <ContentValuesHowSection>
//             <Label>Helper 2</Label>
//             <TagValue>{how.truck.mover3.name}</TagValue>
//           </ContentValuesHowSection>
//         ) : null}

//         {how && how.truck && how.truck.mover4 && how.truck.mover4.name ? (
//           <ContentValuesHowSection>
//             <Label>Helper 3</Label>
//             <TagValue>{how.truck.mover4.name}</TagValue>
//           </ContentValuesHowSection>
//         ) : null}

//         {how && how.truck && how.truck.mover5 && how.truck.mover5.name ? (
//           <ContentValuesHowSection>
//             <Label>Helper 4</Label>
//             <TagValue>{how.truck.mover5.name}</TagValue>
//           </ContentValuesHowSection>
//         ) : null}

//         {how && how.truck && how.truck.mover6 && how.truck.mover6.name ? (
//           <ContentValuesHowSection>
//             <Label>Helper 5</Label>
//             <TagValue>{how.truck.mover6.name}</TagValue>
//           </ContentValuesHowSection>
//         ) : null}
//       </ContainerHowSection>
//     );
//   }
// }
