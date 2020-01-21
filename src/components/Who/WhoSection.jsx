import React from "react";
import { ContainerWhoSection, ContentWhoValues, Label, Values } from "./styles";

export default class WhoSection extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      who: props.who,
      permissions: props.permissions
    };
  }

  UNSAFE_componentWillReceiveProps(nextProps) {
    if (
      nextProps.who !== this.props.who ||
      nextProps.permissions !== this.props.permissions
    ) {
      this.setState({
        who: nextProps.who,
        permissions: nextProps.permissions
      });
    }
  }

  render() {
    const { who, permissions } = this.state;
    return (
      <ContainerWhoSection>
        {who && who.name && permissions.can_view_customer_contact ? (
          <ContentWhoValues isFirst>
            <Label>Customer</Label>
            <Values>{who.name}</Values>
          </ContentWhoValues>
        ) : null}

        {who && who.home_phone && permissions.can_view_customer_contact ? (
          <ContentWhoValues>
            <Label>Home Phone</Label>
            <Values>{who.home_phone}</Values>
          </ContentWhoValues>
        ) : null}

        {who && who.cell_phone && permissions.can_view_customer_contact ? (
          <ContentWhoValues>
            <Label>Cell Phone</Label>
            <Values>{who.cell_phone}</Values>
          </ContentWhoValues>
        ) : null}

        {who && who.work_phone && permissions.can_view_customer_contact ? (
          <ContentWhoValues>
            <Label>Work Phone</Label>
            <Values>{who.work_phone}</Values>
          </ContentWhoValues>
        ) : null}

        {who && who.email && permissions.can_view_customer_contact ? (
          <ContentWhoValues>
            <Label>Email</Label>
            <Values>{who.email}</Values>
          </ContentWhoValues>
        ) : null}

        {who && who.move_type ? (
          <ContentWhoValues>
            <Label>Move Type</Label>
            <Values>{who.move_type}</Values>
          </ContentWhoValues>
        ) : null}
      </ContainerWhoSection>
    );
  }
}
