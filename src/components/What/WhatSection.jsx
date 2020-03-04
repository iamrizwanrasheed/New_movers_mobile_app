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
// }

// import React from "react";

// import {
//   ContainerWhatSection,
//   ContentValuesWhatSection,
//   Label,
//   TagValue
// } from "./styles";

// export default class WhatSection extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       what: props.what
//     };
//   }

//   UNSAFE_componentWillReceiveProps(nextProps) {
//     if (nextProps.what !== this.props.what) {
//       this.setState({
//         what: nextProps.what
//       });
//     }
//   }

//   render() {
//     const { what } = this.state;
//     return (
//       <ContainerWhatSection>
//         {what && what.cargo_type ? (
//           <ContentValuesWhatSection isFirst>
//             <Label>Cargo Type</Label>
//             <TagValue>{what.cargo_type}</TagValue>
//           </ContentValuesWhatSection>
//         ) : null}

//         {what && what.descriptor ? (
//           <ContentValuesWhatSection>
//             <Label>Descriptor</Label>
//             <TagValue>{what.descriptor}</TagValue>
//           </ContentValuesWhatSection>
//         ) : null}

//         {what && what.cargo_room ? (
//           <ContentValuesWhatSection>
//             <Label>#Rooms</Label>
//             <TagValue>{what.cargo_room}</TagValue>
//           </ContentValuesWhatSection>
//         ) : null}

//         {what && what.cargo_weight ? (
//           <ContentValuesWhatSection>
//             <Label>Weight</Label>
//             <TagValue>{what.cargo_weight}</TagValue>
//           </ContentValuesWhatSection>
//         ) : null}

//         {what && what.cargo_cubic ? (
//           <ContentValuesWhatSection>
//             <Label>Volume</Label>
//             <TagValue>{what.cargo_cubic}</TagValue>
//           </ContentValuesWhatSection>
//         ) : null}

//         {what && what.cargo_note ? (
//           <ContentValuesWhatSection>
//             <Label>Notes</Label>
//             <TagValue>{what.cargo_note}</TagValue>
//           </ContentValuesWhatSection>
//         ) : null}
//       </ContainerWhatSection>
//     );
//   }
// }
