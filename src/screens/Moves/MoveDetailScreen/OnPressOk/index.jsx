/* eslint-disable no-case-declarations */
/* eslint-disable prettier/prettier */

import { round } from "../../../../utils/helperFunction";

import Start from "./Start";
import MinTotalTime from "./MinTotalTime";
import EstimatedWorkTime from "./EstimatedWorkTime";
import Break from "./Break";
import Travel from "./Travel";
import Stop from "./Stop";

import { AsyncStorage } from "react-native";

async function onPressOk(
  action,
  date,
  data,
  props,
  othersState
  //
  // statePaymentAmount, // this is paymentAmount, only change name here
  // receiverSelected,
  // paymentTypeSelected,
  // updatePaymentAmount,
  // setCompleteStage,
  // //
  // setConfirmAction,
  // setCostHourlyStartAction,
  // setMinimumTotalTimeAction,
  // setEstimatedWorkTimeAction,
  // setCostHourlyBreakAction,
  // setCostHourlyTravelAction,
  // setCostHourlyStopAction,
  // setSendInvoiceStage
) {
  const current_user_email = await AsyncStorage.getItem("current_email");
  const current_user_name = await AsyncStorage.getItem("current_username");
  let pending;

  switch (action) {
    // When confirm, start action and update the response, with received_pending=true
    case "confirm":
      if (data?.how?.truck?.user?.email === current_user_email && !data.move.received){
        pending = "receive_pending";
      }
      else if (data?.how?.truck?.mover2?.email === current_user_email && !data.move.received_helper1){
        pending = "receive_pending_helper1";
      }
      else if (data?.how?.truck?.mover3?.email === current_user_email && !data.move.received_helper2){
        pending = "receive_pending_helper2";
      }
      else if (data?.how?.truck?.mover4?.email === current_user_email && !data.move.received_helper3){
        pending = "receive_pending_helper3";
      }
      else if (data?.how?.truck?.mover5?.email === current_user_email && !data.move.received_helper4){
        pending = "receive_pending_helper4";
      }
      else if (data?.how?.truck?.mover6?.email === current_user_email && !data.move.received_helper5){
        pending = "receive_pending_helper5";
      }
      else{
        pending = "confirm_pending";
      }

      props.setConfirmAction(data.move.id, pending);
      break;
    // When confirm,   update_move action and update the sub_state manually because the API not return that value CHECK AGAIN
    case "start":
      Start(data, date, props.setCostHourlyStartAction);
      break;
    case "min_total_time":
      MinTotalTime(data, date, props.setMinimumTotalTimeAction);
      break;
    case "estimated_work_time":
      EstimatedWorkTime(data, date, props.setEstimatedWorkTimeAction);
      break;
    case "break":
      Break(data, date, props.setCostHourlyBreakAction);
      break;
    case "travel":
      Travel(data, date, props.setCostHourlyTravelAction);
      break;
    case "stop":
      Stop(data, date, props.setCostHourlyStopAction);
      break;
    case "Send Invoice":
      // Set paynow to true
      props.setSendInvoiceStage(data.move.id, true);
      break;
    case "complete":
      const totalCost = parseFloat(data.move.total_cost || 0);
      const deposit = parseFloat(data.money.desposit || 0);
      const paymentAmount = parseFloat(othersState.paymentAmount || 0);
      const balanceDue = round(
        parseFloat(totalCost - deposit - paymentAmount),
        2
      );

      props.updatePaymentAmount(
        data.move.id,
        data.money.move_cost.id,
        paymentAmount,
        balanceDue,
        othersState.receiverSelected,
        othersState.paymentTypeSelected
      );
      if (balanceDue <= 0) {
        props.setCompleteStage(data.move.id);
      }
      break;
    default:
  }
}

export default onPressOk;
