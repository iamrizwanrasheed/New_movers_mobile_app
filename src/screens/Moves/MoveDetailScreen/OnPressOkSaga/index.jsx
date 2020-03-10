/* eslint-disable no-case-declarations */
/* eslint-disable prettier/prettier */

import { round } from "../../../../utils/helperFunction";

import Start from "./Start";
import MinTotalTime from "./MinTotalTime";
import EstimatedWorkTime from "./EstimatedWorkTime";
import Break from "./Break";
import Travel from "./Travel";
import Stop from "./Stop";

function onPressOk(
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
  console.log(Object.keys(props));
  switch (action) {
    // When confirm, start action and update the response, with received_pending=true
    case "confirm":
      props.setConfirmAction(data.move.id);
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
    case "sendInvoice":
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
