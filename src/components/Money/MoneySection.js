import React from "react";
import { View } from "native-base";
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
      other_cost_description: "",
      other_cost_amount: "",
      packing_description: "",
      packing_amount: ""
    };
  }

  onChangeTextHandler = (value, input) => {
    this.setState({ [input]: value });
  };

  render() {
    console.log("state", this.state);
    const { money } = this.props;
    const { move } = this.props;
    return (
      <View
        style={{ flex: 1, flexDirection: "column" }}
      >
        {/*Move cost section*/}
        {money.move_cost.move_cost != "" && money.move_cost.move_cost != 0 ? (
          <MoveCost money={money} />
        ) : null}

        {/*Discount section*/}
        {move.discount_selected &&
        money.discount.discount != "" &&
        money.discount.discount != 0 ? (
          <Discount money={money} />
        ) : null}

        {/*Packing section*/}
        {move.packing_selected &&
        money.packing_supplies.total_packing != "" &&
        money.packing_supplies.total_packing != 0 ? (
          <Packing
            money={money}
            onChangeTextHandler={this.onChangeTextHandler}
          />
        ) : null}

        {/*Other cost section*/}
        {move.other_cost_selected &&
        money.other_cost.other_cost != "" &&
        money.other_cost.other_cost != 0 ? (
          <OtherCost
            money={money}
            onChangeTextHandler={this.onChangeTextHandler}
          />
        ) : null}

        {/*Surcharge section*/}
        {move.surchage_selected &&
        money.surcharge.surcharge != "" &&
        money.surcharge.surcharge != 0 ? (
          <Surcharge
            money={money}
            onChangeTextHandler={this.onChangeTextHandler}
          />
        ) : null}

        {/*Fuel section*/}
        {move.fuel_cost_selected &&
        money.fuel.fuel_cost != "" &&
        money.fuel.fuel_cost != 0 ? (
          <Fuel money={money} onChangeTextHandler={this.onChangeTextHandler} />
        ) : null}

        {/*Insurance section*/}
        {money.insurance_selected &&
        money.insurance.insurance_cost != "" &&
        money.insurance.insurance_cost != 0 ? (
          <Insurance money={money} />
        ) : null}

        {/*Taxes section*/}
        {money.taxes_selected ? <Taxes money={money} /> : null}

        {/*Payment section*/}
        {money.desposit && money.desposit != "" && money.desposit != 0 ? (
          <Payment money={money} move={move} />
        ) : null}
      </View>
    );
  }
}
