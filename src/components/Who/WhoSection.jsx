/* eslint-disable camelcase */
import React, { useEffect, useState } from "react";
import { ContainerWhoSection, ContentWhoValues, Label, Values } from "./styles";

export default function WhoSection({ who, permissions }) {
  const [state_who, set_state_who] = useState({});
  const [state_permissions, set_state_permissions] = useState({});

  useEffect(() => {
    set_state_who(who);
    set_state_permissions(permissions);
  }, [who, permissions]);

  // render() {
  //   const { who, permissions } = this.state;
  return (
    <ContainerWhoSection>
      {state_who &&
      state_who.name &&
      state_permissions.can_view_customer_contact ? (
        <ContentWhoValues isFirst>
          <Label>Customer</Label>
          <Values>{state_who.name}</Values>
        </ContentWhoValues>
      ) : null}

      {state_who &&
      state_who.home_phone &&
      state_permissions.can_view_customer_contact ? (
        <ContentWhoValues>
          <Label>Home Phone</Label>
          <Values>{state_who.home_phone}</Values>
        </ContentWhoValues>
      ) : null}

      {state_who &&
      state_who.cell_phone &&
      state_permissions.can_view_customer_contact ? (
        <ContentWhoValues>
          <Label>Cell Phone</Label>
          <Values>{state_who.cell_phone}</Values>
        </ContentWhoValues>
      ) : null}

      {state_who &&
      state_who.work_phone &&
      state_permissions.can_view_customer_contact ? (
        <ContentWhoValues>
          <Label>Work Phone</Label>
          <Values>{state_who.work_phone}</Values>
        </ContentWhoValues>
      ) : null}

      {state_who &&
      state_who.email &&
      state_permissions.can_view_customer_contact ? (
        <ContentWhoValues>
          <Label>Email</Label>
          <Values>{state_who.email}</Values>
        </ContentWhoValues>
      ) : null}

      {state_who && state_who.move_type ? (
        <ContentWhoValues>
          <Label>Move Type</Label>
          <Values>{state_who.move_type}</Values>
        </ContentWhoValues>
      ) : null}
    </ContainerWhoSection>
  );
}
// }

// import React from "react";
// import { ContainerWhoSection, ContentWhoValues, Label, Values } from "./styles";

// export default class WhoSection extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       who: props.who,
//       permissions: props.permissions
//     };
//   }

//   UNSAFE_componentWillReceiveProps(nextProps) {
//     if (
//       nextProps.who !== this.props.who ||
//       nextProps.permissions !== this.props.permissions
//     ) {
//       this.setState({
//         who: nextProps.who,
//         permissions: nextProps.permissions
//       });
//     }
//   }

//   render() {
//     const { who, permissions } = this.state;
//     return (
//       <ContainerWhoSection>
//         {who && who.name && permissions.can_view_customer_contact ? (
//           <ContentWhoValues isFirst>
//             <Label>Customer</Label>
//             <Values>{who.name}</Values>
//           </ContentWhoValues>
//         ) : null}

//         {who && who.home_phone && permissions.can_view_customer_contact ? (
//           <ContentWhoValues>
//             <Label>Home Phone</Label>
//             <Values>{who.home_phone}</Values>
//           </ContentWhoValues>
//         ) : null}

//         {who && who.cell_phone && permissions.can_view_customer_contact ? (
//           <ContentWhoValues>
//             <Label>Cell Phone</Label>
//             <Values>{who.cell_phone}</Values>
//           </ContentWhoValues>
//         ) : null}

//         {who && who.work_phone && permissions.can_view_customer_contact ? (
//           <ContentWhoValues>
//             <Label>Work Phone</Label>
//             <Values>{who.work_phone}</Values>
//           </ContentWhoValues>
//         ) : null}

//         {who && who.email && permissions.can_view_customer_contact ? (
//           <ContentWhoValues>
//             <Label>Email</Label>
//             <Values>{who.email}</Values>
//           </ContentWhoValues>
//         ) : null}

//         {who && who.move_type ? (
//           <ContentWhoValues>
//             <Label>Move Type</Label>
//             <Values>{who.move_type}</Values>
//           </ContentWhoValues>
//         ) : null}
//       </ContainerWhoSection>
//     );
//   }
// }
