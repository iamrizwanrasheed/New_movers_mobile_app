/* eslint-disable camelcase */
import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import { Ionicons } from "@expo/vector-icons";

import { Text, View, Button, Icon } from "native-base";

import { getFormattedDate } from "../../utils/helperFunction";

import { Creators as moveDetailsAction } from "../../store/ducks/moveDetails";
import MoveDetailScreen from "../../screens/Moves/MoveDetailScreen/forSaga";

function MoveDetailContainer({ navigation }) {
  const move = useSelector(state => state.moveDetails);
  const dispatch = useDispatch();

  const {
    move_details_feching_data,
    call_set_confirm_data,
    //
    call_set_cost_hourly_minimum_total_time_data_success,
    call_set_cost_hourly_start_data_success,
    call_set_cost_hourly_stop_data_success,
    call_set_cost_hourly_travel_data_success,
    call_set_cost_hourly_break_data_success,
    call_set_move_hourly_rate_success,
    call_set_estimation_time_data_success,
    //
    call_set_packing_amount_data_success,
    call_set_others_cost_amount_data_success,
    call_set_surcharge_cost_amount_data_success,
    call_set_tip_amount_data_success,
    call_set_settlement_amount_data_success,
    call_set_payment_amount_data_success,
    call_set_ferry_amount_success,
    call_set_deposit_amount_success,
    //
    call_set_discount_type1_success,
    call_set_discount_amount1_success,
    call_set_discount_notes1_success,
    call_set_discount_type2_success,
    call_set_discount_amount2_success,
    call_set_discount_notes2_success,
    call_set_discount_type3_success,
    call_set_discount_amount3_success,
    call_set_discount_notes3_success,
    //
    call_set_fuel_type_success,
    call_set_fuel_amount_success,
    call_set_fuel_kilometers_success,
    call_set_insurance_type_success,
    call_set_insurance_amount_success,
    call_set_insurance_valuation_success,
    //
    call_set_stair_charge_type_success,
    call_set_stair_charge_amount_success,
    call_set_stair_charge_stairs_success,
    //
    call_set_complete_stage_data_success,
    call_set_send_invoice_stage_data_success,
    call_set_gst_tax_checked_success,
    call_set_pst_tax_checked_success,
    //
    call_set_costs_selected_success,
    call_update_charges_success,
    call_move_cost_type_success
  } = moveDetailsAction;

  useEffect(() => {
    const moveRecordId = navigation.getParam("id");
    navigation.setParams({
      getMoveDetails: move_details_feching_data,
      dispatch
    });

    dispatch(move_details_feching_data(moveRecordId));
  }, []);

  return (
    <MoveDetailScreen
      move={move}
      navigation={navigation}
      dispatch={dispatch}
      getMoveDetails={move_details_feching_data}
      setConfirmAction={call_set_confirm_data}
      setMinimumTotalTimeAction={
        call_set_cost_hourly_minimum_total_time_data_success
      }
      setCostHourlyStartAction={call_set_cost_hourly_start_data_success}
      setCostHourlyStopAction={call_set_cost_hourly_stop_data_success}
      setCostHourlyTravelAction={call_set_cost_hourly_travel_data_success}
      setCostHourlyBreakAction={call_set_cost_hourly_break_data_success}
      updateMoveHourlyRate={call_set_move_hourly_rate_success}
      setEstimatedWorkTimeAction={call_set_estimation_time_data_success}
      //
      updatePackingAmount={call_set_packing_amount_data_success}
      updateOtherCostAmount={call_set_others_cost_amount_data_success}
      updateSurchargeCostAmount={call_set_surcharge_cost_amount_data_success}
      updateTipCostAmount={call_set_tip_amount_data_success}
      updateSettlementCostAmount={call_set_settlement_amount_data_success}
      updatePaymentAmount={call_set_payment_amount_data_success}
      updateFerryCostAmount={call_set_ferry_amount_success}
      updateDeposit={call_set_deposit_amount_success}
      //
      updateDiscount1Type={call_set_discount_type1_success}
      updateDiscount1Amount={call_set_discount_amount1_success}
      updateDiscount1Notes={call_set_discount_notes1_success}
      updateDiscount2Type={call_set_discount_type2_success}
      updateDiscount2Amount={call_set_discount_amount2_success}
      updateDiscount2Notes={call_set_discount_notes2_success}
      updateDiscount3Type={call_set_discount_type3_success}
      updateDiscount3Amount={call_set_discount_amount3_success}
      updateDiscount3Notes={call_set_discount_notes3_success}
      //
      updateFuelType={call_set_fuel_type_success}
      updateFuelAmount={call_set_fuel_amount_success}
      updateFuelKilometers={call_set_fuel_kilometers_success}
      updateInsuranceType={call_set_insurance_type_success}
      updateInsuranceAmount={call_set_insurance_amount_success}
      updateInsuranceValuation={call_set_insurance_valuation_success}
      //
      setCompleteStage={call_set_complete_stage_data_success}
      setSendInvoiceStage={call_set_send_invoice_stage_data_success}
      updateGstTaxChecked={call_set_gst_tax_checked_success}
      updatePstTaxChecked={call_set_pst_tax_checked_success}
      //
      updateStairChargeType={call_set_stair_charge_type_success}
      updateStairChargeAmount={call_set_stair_charge_amount_success}
      updateStairChargeStairs={call_set_stair_charge_stairs_success}
      //
      updateCostsSelected={call_set_costs_selected_success}
      updateCharges={call_update_charges_success}
      updateMoveCostType={call_move_cost_type_success}
    />
  );
}

MoveDetailContainer.navigationOptions = ({ navigation }) => ({
  title: `${navigation.getParam("clientName")} · ${getFormattedDate(
    navigation.getParam("moveTime")
  )} `,
  headerTintColor: "#fff",
  headerStyle: {
    backgroundColor: navigation.getParam("color")
  },
  headerLeft: () => (
    <View>
      <Button transparent onPress={() => navigation.navigate("Moves")}>
        <Text style={{ color: "white", fontSize: 20 }}>
          <Ionicons name="ios-arrow-round-back" size={30} color="#fff" />
        </Text>
      </Button>
    </View>
  ),
  headerRight: () => (
    <View>
      <Button
        transparent
        onPress={() =>
          // navigation.state.params.getMoveDetails(navigation.getParam("id"))
          navigation.state.params.dispatch(
            navigation.state.params.getMoveDetails(navigation.getParam("id"))
          )
        }
      >
        <Icon name="ios-refresh" style={{ color: "white", fontSize: 20 }} />
      </Button>
    </View>
  )
});

export default MoveDetailContainer;
