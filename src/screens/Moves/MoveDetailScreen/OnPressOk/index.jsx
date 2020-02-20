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
  data,
  action,
  date,
  //
  statePaymentAmount, // this is paymentAmount, only change name here
  receiverSelected,
  paymentTypeSelected,
  updatePaymentAmount,
  setCompleteStage,
  //
  setConfirmAction,
  setCostHourlyStartAction,
  setMinimumTotalTimeAction,
  setEstimatedWorkTimeAction,
  setCostHourlyBreakAction,
  setCostHourlyTravelAction,
  setCostHourlyStopAction,
  setSendInvoiceStage
) {
  switch (action) {
    // When confirm, start action and update the response, with received_pending=true
    case "confirm":
      setConfirmAction(data.move.id);
      break;
    // When confirm,   update_move action and update the sub_state manually because the API not return that value CHECK AGAIN
    case "start":
      Start(data, date, setCostHourlyStartAction);
      break;
    case "min_total_time":
      MinTotalTime(data, date, setMinimumTotalTimeAction);
      break;
    case "estimated_work_time":
      EstimatedWorkTime(data, date, setEstimatedWorkTimeAction);
      break;
    case "break":
      Break(data, date, setCostHourlyBreakAction);
      break;
    case "travel":
      Travel(data, date, setCostHourlyTravelAction);
      break;
    case "stop":
      Stop(data, date, setCostHourlyStopAction);
      break;
    case "sendInvoice":
      // Set paynow to true
      setSendInvoiceStage(data.move.id, true);
      break;
    case "complete":
      const totalCost = parseFloat(data.move.total_cost || 0);
      const deposit = parseFloat(data.money.desposit || 0);
      const paymentAmount = parseFloat(statePaymentAmount || 0);
      const balanceDue = round(
        parseFloat(totalCost - deposit - paymentAmount),
        2
      );
      updatePaymentAmount(
        data.move.id,
        data.money.move_cost.id,
        paymentAmount,
        balanceDue,
        receiverSelected,
        paymentTypeSelected
      );
      if (balanceDue <= 0) {
        setCompleteStage(data.move.id);
      }
      break;
    default:
  }
}

export default onPressOk;
