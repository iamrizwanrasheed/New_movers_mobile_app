import React from "react";
import { View, Text, CheckBox, Input, Item } from "native-base";

export default class MoneySection extends React.Component {
  constructor(props) {
    super(props);
  }

  getSymbol(type) {
    if (type) {
      switch (type.toLowerCase()) {
        case "hourly":
          return "h";
        case "percent":
          return "%";
        default:
          return " " + type;
      }
    }
    return type;
  }

  render() {
    const { money } = this.props;
    const { balanceDue } = this.props;
    return (
      <View style={{ flex: 1, flexDirection: "column" }}>
        {money.detail.move_cost != "" ? (
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <View style={{ flexDirection: "row" }}>
              <Text style={{ fontWeight: "bold", fontSize: 13 }}>
                Move cost
              </Text>
              <Text style={{ fontSize: 11, color: "gray", marginLeft: 5 }}>
                ${money.detail.hourly_rate}/
                {this.getSymbol(money.detail.cost_type)}
              </Text>
            </View>
            <Text style={{ fontWeight: "bold", fontSize: 13 }}>
              ${money.detail.move_cost}
            </Text>
          </View>
        ) : null}

        {money.discount.amount && money.discount.amount != "" ? (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              paddingTop: 10
            }}
          >
            <View style={{ flexDirection: "row" }}>
              <Text style={{ fontWeight: "bold", fontSize: 13 }}>Discount</Text>
              <Text style={{ fontSize: 11, color: "gray", marginLeft: 5 }}>
                {money.discount.amount}
                {this.getSymbol(money.discount.discount_type)} of Move Cost -{" "}
                {money.discount.notes} discount
              </Text>
            </View>
            <Text style={{ fontWeight: "bold", fontSize: 13 }}>
              -$
              {money.discount.discount}
            </Text>
          </View>
        ) : null}

        <View style={{ flexDirection: "column" }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              paddingTop: 10
            }}
          >
            <Text style={{ fontWeight: "bold", fontSize: 13 }}>Packing</Text>

            <Text style={{ fontWeight: "bold", fontSize: 13 }}>$00.00</Text>
          </View>
          <View
            style={{
              flexDirection: "row",
              padding: 10
            }}
          >
            <Item regular style={{ flex: 3 }}>
              <Input placeholder="Description" placeholderTextColor="gray" />
            </Item>
            <Item regular style={{ flex: 1 }}>
              <Input placeholder="Amount" placeholderTextColor="gray" />
            </Item>
          </View>
        </View>

        <View style={{ flexDirection: "column" }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              paddingTop: 10
            }}
          >
            <Text style={{ fontWeight: "bold", fontSize: 13 }}>Other Cost</Text>

            <Text style={{ fontWeight: "bold", fontSize: 13 }}>$00.00</Text>
          </View>

          <View
            style={{
              flexDirection: "row",
              padding: 10
            }}
          >
            <View
              style={{
                flex: 3,
                flexDirection: "row",
                justifyContent: "space-around"
              }}
            >
              <CheckBox checked={false} />
              <Text>GST</Text>
              <CheckBox checked={false} />
              <Text>PST</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Item regular>
                <Input placeholder="Amount" placeholderTextColor="gray" />
              </Item>
            </View>
          </View>
          <View
            style={{
              flexDirection: "row",
              padding: 10
            }}
          >
            <Item regular style={{ flex: 1 }}>
              <Input placeholder="Description" placeholderTextColor="gray" />
            </Item>
          </View>
        </View>

        <View style={{ flexDirection: "column" }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              paddingTop: 10
            }}
          >
            <Text style={{ fontWeight: "bold", fontSize: 13 }}>Surcharge</Text>

            <Text style={{ fontWeight: "bold", fontSize: 13 }}>$00.00</Text>
          </View>

          <View
            style={{
              flexDirection: "row",
              padding: 10
            }}
          >
            <View
              style={{
                flex: 3,
                flexDirection: "row",
                justifyContent: "space-around"
              }}
            >
              <CheckBox checked={false} />
              <Text style={{ marginLeft: 20 }}>GST</Text>
              <CheckBox checked={false} />
              <Text style={{ marginLeft: 20 }}>PST</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Item regular>
                <Input placeholder="Amount" placeholderTextColor="gray" />
              </Item>
            </View>
          </View>
        </View>

        <View
          style={{
            flexDirection: "row",
            padding: 10
          }}
        >
          <Item regular style={{ flex: 1 }}>
            <Input placeholder="Description" placeholderTextColor="gray" />
          </Item>
        </View>

        {money.insurance.amount && money.insurance.amount != "" ? (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              paddingTop: 10
            }}
          >
            <View style={{ flexDirection: "row" }}>
              <Text style={{ fontWeight: "bold", fontSize: 13 }}>
                Insurance
              </Text>
              <Text style={{ fontSize: 11, color: "gray", marginLeft: 5 }}>
                {money.insurance.amount}
                {money.insurance.insurance_type} - {money.insurance.description}
              </Text>
            </View>
            <Text style={{ fontWeight: "bold", fontSize: 13 }}>
              ${money.insurance.insurance_cost}
            </Text>
          </View>
        ) : null}

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            paddingTop: 10
          }}
        >
          <View style={{ flexDirection: "row" }}>
            <Text style={{ fontWeight: "bold", fontSize: 13 }}>Taxes</Text>
            <Text style={{ fontSize: 13, color: "gray", marginLeft: 5 }}>
              GST/HST $24.64 + PST $8.82
            </Text>
          </View>
          <Text style={{ fontWeight: "bold", fontSize: 13 }}>$33.46</Text>
        </View>

        {money.desposit && money.desposit != "" ? (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              paddingTop: 10
            }}
          >
            <View style={{ flexDirection: "row" }}>
              <Text style={{ fontWeight: "bold", fontSize: 13 }}>
                Payment
              </Text>
              <Text style={{ fontSize: 11, color: "gray", marginLeft: 5 }}>
                Deposit: ${money.desposit} - Due: ${balanceDue}
              </Text>
            </View> 
          </View>
        ) : null}
      </View>
    );
  }
}
