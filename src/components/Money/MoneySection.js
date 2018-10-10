import React from "react";
import { View, Button, Text } from "native-base";
import MoveCost from "./MoveCost";
import Discount from "./Discount";
import Insurance from "./Insurance";
import Taxes from "./Taxes";
import Payment from "./Payment";
import Packing from "./Packing";
import OtherCost from "./OtherCost";
import Surcharge from "./Surcharge";
import Fuel from "./Fuel";

export default class MoneySection extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      money: {},
      move: {}
    };
  }

  componentDidMount() {
    const { money, move } = this.props;
    this.setState({ money: money, move: move });
  }

  onChangeTextHandler = (value, input) => {
    this.setState({ [input]: value });
  };

  render() {
    const { money } = this.state;
    const { move } = this.state;
    return (
      <View style={{ flex: 1, flexDirection: "column" }}>
        {/*Move cost section*/}
        {money &&
        move &&
        money.move_cost &&
        money.move_cost.move_cost != "" &&
        money.move_cost.move_cost != 0 ? (
          <MoveCost money={money} />
        ) : null}

        {/*Discount section*/}
        {move &&
        money &&
        move.discount_selected &&
        money.discount.discount != "" &&
        money.discount.discount != 0 ? (
          <Discount money={money} />
        ) : null}

        {/*Packing section*/}
        {move &&
        money &&
        move.packing_selected &&
        money.packing_supplies.total_packing != "" &&
        money.packing_supplies.total_packing != 0 ? (
          <Packing
            money={money}
            onChangeTextHandler={this.onChangeTextHandler}
          />
        ) : null}

        {/*Other cost section*/}
        {money &&
        move &&
        move.other_cost_selected &&
        money.other_cost.other_cost != "" &&
        money.other_cost.other_cost != 0 ? (
          <OtherCost
            money={money}
            onChangeTextHandler={this.onChangeTextHandler}
          />
        ) : null}

        {/*Surcharge section*/}
        {move &&
        money &&
        move.surchage_selected &&
        money.surcharge.surcharge != "" &&
        money.surcharge.surcharge != 0 ? (
          <Surcharge
            money={money}
            onChangeTextHandler={this.onChangeTextHandler}
          />
        ) : null}

        {/*Fuel section*/}
        {move &&
        money &&
        move.fuel_cost_selected &&
        money.fuel.fuel_cost != "" &&
        money.fuel.fuel_cost != 0 ? (
          <Fuel money={money} onChangeTextHandler={this.onChangeTextHandler} />
        ) : null}

        {/*Insurance section*/}
        {move &&
        money &&
        money.insurance_selected &&
        money.insurance.insurance_cost != "" &&
        money.insurance.insurance_cost != 0 ? (
          <Insurance money={money} />
        ) : null}

        {/*Taxes section*/}
        {move && money && money.taxes_selected ? <Taxes money={money} /> : null}

        {/*Payment section*/}
        {move &&
        money &&
        money.desposit &&
        money.desposit != "" &&
        money.desposit != 0 ? (
          <Payment money={money} move={move} />
        ) : null}

        {/*Actions*/}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-around",
            margin: 5
          }}
        >
          <Button bordered dark>
            <Text>Charge</Text>
          </Button>

          <Button bordered dark>
            <Text>Type</Text>
          </Button>

          <Button bordered dark>
            <Text>Payment</Text>
          </Button>
        </View>

        {/*Total section*/}
        <View
          style={{
            borderBottomColor: "gray",
            borderBottomWidth: 1,
            marginTop: 20
          }}
        />

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: 5,
          }}
        >
          <Text style={{ fontWeight: "bold", fontSize: 13 }}>Total</Text>

          <Text style={{ fontWeight: "bold", fontSize: 13 }}>{move.total_cost}$</Text>
        </View>
      </View>
    );
  }
}
