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
  const { dispatch } = props;
  switch (action) {
    // When confirm, start action and update the response, with received_pending=true
    case "confirm":
      dispatch(props.setConfirmAction(data.move.id));
      break;
    // When confirm,   update_move action and update the sub_state manually because the API not return that value CHECK AGAIN
    case "start":
      Start(data, date, props.setCostHourlyStartAction, dispatch);
      break;
    case "min_total_time":
      MinTotalTime(data, date, props.setMinimumTotalTimeAction, dispatch);
      break;
    case "estimated_work_time":
      EstimatedWorkTime(data, date, props.setEstimatedWorkTimeAction, dispatch);
      break;
    case "break":
      Break(data, date, props.setCostHourlyBreakAction, dispatch);
      break;
    case "travel":
      Travel(data, date, props.setCostHourlyTravelAction, dispatch);
      break;
    case "stop":
      Stop(data, date, props.setCostHourlyStopAction, dispatch);
      break;
    case "sendInvoice":
      // Set paynow to true
      dispatch(
        props.setSendInvoiceStage({ moveRecordId: data.move.id, payNow: true })
      );
      break;
    case "complete":
      const totalCost = parseFloat(data.move.total_cost || 0);
      const deposit = parseFloat(data.money.desposit || 0);
      const paymentAmount = parseFloat(othersState.paymentAmount || 0);
      const balanceDue = round(
        parseFloat(totalCost - deposit - paymentAmount),
        2
      );

      dispatch(
        props.updatePaymentAmount({
          moveId: data.move.id,
          moveCostId: data.money.move_cost.id,
          payment: paymentAmount,
          balanceDue,
          receiverSelected: othersState.receiverSelected,
          paymentTypeSelected: othersState.paymentTypeSelected
        })
      );

      if (balanceDue <= 0) {
        dispatch(props.setCompleteStage({ moveRecordId: data.move.id }));
      }
      break;
    default:
  }
}

export default onPressOk;
