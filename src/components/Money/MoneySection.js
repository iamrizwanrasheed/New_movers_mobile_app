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
import ButtonTimePicker from "../ButtonTimePicker";

export default class MoneySection extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      money: {},
      move: {},
      breakTimeVisible: false
    };
  }

  componentDidMount() {
    const { money, move } = this.props;
    this.setState({ money: money, move: move });
  }

  _handleDatePicked = (type, date) => {
    console.log("handle data picker money section", type, date);
    this.props.handleActionButton(type, date);
  };

  componentWillReceiveProps(nextProps) {
    console.log("props:", this.props.money);
    console.log("nexprops:", nextProps.move);
    if (
      nextProps.money != this.props.money ||
      nextProps.move != this.props.move
    ) {
      this.setState({ money: nextProps.money, move: nextProps.move });
    }
  }

  render() {
    const { money, move } = this.state;
    return (
      <View style={{ flex: 1, flexDirection: "column" }}>
        {/*Move cost section*/}
        {money && move && money.move_cost ? <MoveCost money={money} /> : null}

        {/*Time pickers*/}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-around",
            margin: 5
          }}
        >
          <ButtonTimePicker
            title={"Start"}
            type={"start"}
            value={money.start_time}
            _handleDatePicked={this._handleDatePicked}
          />
          <ButtonTimePicker
            title={"Stop"}
            type={"stop"}
            value={money.stop_time}
            _handleDatePicked={this._handleDatePicked}
          />

          {money.move_cost && (
            <ButtonTimePicker
              title={"Break"}
              type={"break"}
              value={money.move_cost.breaks}
              _handleDatePicked={this._handleDatePicked}
            >
              <Text>Break</Text>
            </ButtonTimePicker>
          )}
        </View>

        {/*Discount 1 section*/}
        {move &&
        money &&
        move.discount_selected &&
        money.discount.discount != "" &&
        money.discount.discount != 0 ? (
          <Discount
            amount={money.discount.amount}
            notes={money.discount.notes}
            discountType={money.discount.discount_type}
            discount={money.discount.discount}
          />
        ) : null}

        {/*Discount 2 section*/}
        {move &&
        money &&
        move.discount2_selected &&
        money.discount.discount2 != "" &&
        money.discount.discount2 != 0 ? (
          <Discount
            amount={money.discount.amount2}
            notes={money.discount.notes2}
            discountType={money.discount.discount_type2}
            discount={money.discount.discount2}
          />
        ) : null}

        {/*Discount 3 section*/}
        {move &&
        money &&
        move.discount3_selected &&
        money.discount.discount3 != "" &&
        money.discount.discount3 != 0 ? (
          <Discount
            amount={money.discount.amount3}
            notes={money.discount.notes3}
            discountType={money.discount.discount_type3}
            discount={money.discount.discount3}
          />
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
            marginTop: 5
          }}
        >
          <Text style={{ fontWeight: "bold", fontSize: 13 }}>Total</Text>

          <Text style={{ fontWeight: "bold", fontSize: 13 }}>
            {move.total_cost}$
          </Text>
        </View>
      </View>
    );
  }
}
