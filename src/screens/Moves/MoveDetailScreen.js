import React from "react";
import { FontAwesome } from "@expo/vector-icons";
import Spinner from "react-native-loading-spinner-overlay";
import Modal from "react-native-modal";
import { getTimeDiff, tConv24 } from "../../utils/helperFunction";
import { calculateTaxes } from "../../utils/screens/Moves/MoveDetailHelper";
import { getFormattedDate } from "../../utils/helperFunction";
import { showAlert, singleAlert } from "../../utils/helperFunction";
import { recalculateAllCosts } from "../../utils/screens/Moves/MoveDetailHelper";
import MoneySection from "../../components/Money/MoneySection";
import WhoSection from "../../components/Who/WhoSection";
import WhatSection from "../../components/What/WhatSection";
import WhereSection from "../../components/Where/WhereSection";
import WhenSection from "../../components/When/WhenSection";
import HowSection from "../../components/How/HowSection";
import ExpandableCard from "../../components/ExpandableCard";
import FabTimePicker from "../../components/FabTimePicker";
import { movedetails, pastMoves } from "../../api";
import {
  StyleSheet,
  ScrollView,
  Dimensions,
  KeyboardAvoidingView,
  AsyncStorage,
  RefreshControl,
  TouchableOpacity
} from "react-native";
import {
  Root,
  Text,
  View,
  Fab,
  Container,
  Content,
  Badge,
  Button,
  Input,
  Item,
  ListItem,
  Left,
  Right,
  Toast,
  Icon
} from "native-base";
import { round } from "../../utils/helperFunction";
// let app = require('../../../app.json');

export default class MoveDetailScreen extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      data: (props.move && props.move.data) || {},
      // Message to show on app
      alert: "",
      // Total cost and total taxes amount
      totalCost: 0,
      totalTaxes: 0,
      // Complete modal values
      receiverSelected: null,
      paymentTypeSelected: null,
      paymentAmount: 0
    };
    // Timeout to wait N seconds after each onChangeText to submit to API
    this.timeout = 0;
  }

  async componentDidMount() {
    const moveRecordId = this.props.navigation.getParam("id");
    this.props.navigation.setParams({
      getMoveDetails: this.props.getMoveDetails
    });
    this.props.getMoveDetails(moveRecordId);
  }

  static getDerivedStateFromProps(props, state) {
    if (!props.move.isFetching && state.data != props.move.data) {
      const { stage, sub_stage, color } = props.move.data;
      const { received } = props.move.data.move;

      let message;
      let actionColor;
      let actionName;
      let actionIcon;
      // Set the header bar color param to the current color returned from API
      props.navigation.setParams({ color });
      // Conditions checking stage, substage, received, invoice sent and invoice accepted
      if ((stage === "Book" || stage === null) && sub_stage === "Start") {
        // Move is Booked and is Started, extra check stage === null because some exceptions
        actionColor = "#ea4335";
        actionName = "stop";
        actionIcon = "stop";
      } else if ((stage === "Book" || stage === null) && sub_stage === "Stop") {
        actionColor = "#b8cc00";
        actionName = "sendInvoice";
        actionIcon = "money";
      } else if (
        (stage === "Book" || stage === null) &&
        !received &&
        sub_stage != "Invoice"
      ) {
        // Move is Booked and need Confirm
        actionColor = "#34a853";
        actionName = "confirm";
        actionIcon = "check";
      } else if (
        (stage === "Book" || stage === null) &&
        received &&
        sub_stage != "Invoice"
      ) {
        // Move is Booked and is confirmed
        actionColor = "#34a853";
        actionName = "start";
        actionIcon = "play";
      } else if (sub_stage === "Invoice") {
        actionColor = "#1e88e5";
        actionName = "submit";
        actionIcon = "share";
      } else {
        console.log(stage, sub_stage);
        console.log(
          "conditions not match! stilll remain to check substage payment and post"
        );
      }
      // Show Unconfirmed by message if "unconfirmed" property has values
      if (props.move.data.unconfirmed) {
        message = ` Unconfirmed by ${props.move.data.unconfirmed}`;
      }
      // Check for substage Payment and Post and overwrite all message built with the following
      if (sub_stage === "Payment") {
        message = "Unposted";
      }
      if (sub_stage === "Post") {
        message = "";
      }
      /* END Total cost and taxes calulation */
      return {
        data: props.move.data || {},
        actionName,
        actionColor,
        actionIcon,
        alert: message
      };
    }
    return null;
  }

  toggleCompleteModal() {
    this.setState({ isCompleteMoveModal: !this.state.isCompleteMoveModal });
  }

  acceptCompleteModal() {
    setTimeout(() => {
      this.onPressOk("complete");
      this.toggleCompleteModal();
    }, 1000);
  }

  /**
   * Handle start, stop, break complete and confirm buttons
   * @param {*} actionName (start, stop, break, submit, confirm)
   * @param {*} time (hh:mm:ss format)
   */
  handleActionButton(actionName, time) {
    const { data } = this.state;
    let alertTitle;
    let alertContent;
    switch (actionName) {
      case "min_total_time":
        alertTitle = "Update Minimum time for this move?";
        alertContent =
          "The value of the minimum time is used to estimate the cost of the move";
        this.moveHandleClick(time, "min_total_time", alertTitle, alertContent);
        break;
      case "estimated_work_time":
        alertTitle = "Update Estimated Work time for this move?";
        alertContent =
          "The value of the estimation time is used to estimate the cost of the move";
        this.moveHandleClick(
          time,
          "estimated_work_time",
          alertTitle,
          alertContent
        );
        break;
      case "start":
        alertTitle = "Start this move?";
        alertContent = "A start time will be recorded on the move contract.";
        this.moveHandleClick(time, "start", alertTitle, alertContent);
        break;
      case "stop":
        alertTitle = "Stop this move?";
        alertContent = "A stop time will be recorded on the move contract.";
        this.moveHandleClick(time, "stop", alertTitle, alertContent);
        break;
      case "break":
        alertTitle = "Update break time for this move?";
        alertContent = "A break time will be recorded on the move contract.";
        this.moveHandleClick(time, "break", alertTitle, alertContent);
        break;
      case "travel":
        alertTitle = "Update travel time for this move?";
        alertContent = "A Travel time will be recorded on the move contract.";
        this.moveHandleClick(time, "travel", alertTitle, alertContent);
        break;
      case "sendInvoice":
        alertTitle = "Send Invoice";
        alertContent = "Pay now mail will be sent to customer";
        this.moveHandleClick(time, "sendInvoice", alertTitle, alertContent);
        break;
      case "submit":
        // Get move record to check if move is completed or not
        const moveId = data.move.id;
        AsyncStorage.getItem("access_token", (err, token) => {
          AsyncStorage.getItem("company", (err, company) => {
            movedetails(token, company, moveId)
              .then(response => {
                if (response.status === "ok") {
                  const stage = response.data.stage;
                  if (stage === "Complete") {
                    Toast.show({
                      text: "Move is already paid",
                      duration: 3000,
                      type: "error"
                    });
                    this.props.getMoveDetails(moveId);
                  } else {
                    this.toggleCompleteModal();
                  }
                }
              })
              .catch(err => {});
          });
        });
        break;
      case "confirm":
        this.confirmHandleClick();
        break;
      default:
        break;
    }
  }

  /**
   * Generic move handleclick,
   */
  moveHandleClick = (date, type, title, content) => {
    setTimeout(() => {
      showAlert(
        () => this.onPressOk(type, date),
        undefined,
        () => this.onPressCancel(type),
        title,
        content
      );
    }, 1000);
  };

  /**
   * Show confirm dialog for each action buttons
   */
  confirmHandleClick = () => {
    const alertTitle = "Confirm this move?";
    const alertContent = "This will confirm that you have received this move.";
    showAlert(
      () => this.onPressOk("confirm"),
      undefined,
      this.onPressCancel("confirm"),
      alertTitle,
      alertContent
    );
  };

  /**
   * Show complete handle click
   */
  completeHandleClick = () => {
    const { data } = this.state;
    const { balanceDue } = data.move.balance_due;
    if (balanceDue > 0.0) {
      // when payment is incomplete
      const alertTitle = "Payment incomplete.";
      const alertContent = "Balance due must be $0.00 to complete this move";
      singleAlert(
        () => this.onPressCancel("payment"),
        alertTitle,
        alertContent
      );
    } else {
      // when payment is complete
      const alertTitle = "Complete this move?";
      const alertContent =
        "You will no longer be able to edit the move contract.";
      showAlert(
        () => this.onPressOk("complete"),
        undefined,
        this.onPressCancel("complete"),
        alertTitle,
        alertContent
      );
    }
  };

  /**
   * Catch all text change for packing_supplies, other_cost and other_costs
   * description and amount
   * @param {*} value
   * @param {*} type
   */
  onChangeTextHandler(value, type) {
    let newTotalCost;
    let totalCostWithTaxes;
    let newBalanceDue;
    let timeStart;
    let timeStop;
    let timeBreak;
    let timeDiff;
    let timeDiffDecimal;
    let timeDiffFormatted;
    let allCost;
    const { data } = this.state;
    const totalTip =
      (data && data.money && data.money.tip && data.money.tip.amount) || 0;
    if (this.timeout) clearTimeout(this.timeout);
    this.timeout = setTimeout(() => {
      /** Move Cost */
      if (type === "move_cost_type") {
        timeStart = data.money.start_time;
        timeBreak = data.money.move_cost.breaks;
        timeStop = data.money.stop_time;
        timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
        timeDiffDecimal = timeDiff.diffInDecimal || 0;
        timeDiffFormatted = timeDiff.diffFormatted || "00:00";

        allCost = recalculateAllCosts(
          value,
          timeStop,
          timeBreak,
          data.money.move_cost.travel,
          timeDiffDecimal,
          data.when.details.estimation_time,
          data.money.move_cost.minimum_time,
          data.money.move_cost.hourly_rate,

          data.move.discount_selected,
          data.money.discount.amount,
          data.money.discount.discount_type,

          data.move.discount2_selected,
          data.money.discount.amount2,
          data.money.discount.discount_type2,

          data.move.discount3_selected,
          data.money.discount.amount3,
          data.money.discount.discount_type3,

          data.move.fuel_cost_selected,
          data.money.fuel.amount,
          data.money.fuel.fuel_type,
          data.money.fuel.kilometers,

          data.move.insurance_selected,
          data.money.insurance.insurance_type,
          data.money.insurance.amount,
          data.money.insurance.valuation,

          data.move.packing_selected,
          data.money.packing_supplies.total_packing,

          data.move.other_cost_selected,
          data.money.other_cost.other_cost,

          data.move.surchage_selected,
          data.money.surcharge.surcharge,

          data.move.ferries_selected,
          data.money.ferries.amount,

          data.move.settlement_selected,
          data.money.settlement.amount,

          data.move.tip_selected,
          data.money.tip.tip_cost,

          data.money.desposit,
          data.money.payment,

          data.province_taxes,
          data.move.pst_checked,
          data.move.gst_hst_checked,
          data.where.location_to
        );

        const fieldsToUpdate = [
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][cost_type]`,
            value
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
            value: allCost.newMoveCost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount]`,
            value: allCost.newDiscount1Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount2]`,
            value: allCost.newDiscount2Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount3]`,
            value: allCost.newDiscount3Cost
          },
          {
            fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
            value: allCost.newFuelCost
          },
          {
            fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
            value: allCost.newInsuranceCost
          },
          {
            fieldId: `move_record[balance_due]`,
            value: allCost.newBalanceDue
          },
          {
            fieldId: `move_record[total_cost]`,
            value: allCost.newTotalCost
          },
          {
            fieldId: `move_record[gst_hst]`,
            value: allCost.hstTax
          },
          {
            fieldId: `move_record[pst]`,
            value: allCost.pstTax
          }
        ];

        this.props.updateMoveCostType(
          data.move.id,
          fieldsToUpdate,
          value,
          allCost.newMoveCost,
          allCost.newDiscount1Cost,
          allCost.newDiscount2Cost,
          allCost.newDiscount3Cost,
          allCost.newFuelCost,
          allCost.newInsuranceCost,
          allCost.newTotalCost,
          allCost.hstTax,
          allCost.pstTax,
          allCost.newBalanceDue,
          timeBreak,
          timeDiffFormatted
        );
      }

      if (type === "move_hourly_rate") {
        value = value.replace("$", "");
        value = value || 0;

        timeStart = data.money.start_time;
        timeBreak = data.money.move_cost.breaks;
        timeStop = data.money.stop_time;
        timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
        timeDiffDecimal = timeDiff.diffInDecimal || 0;
        timeDiffFormatted = timeDiff.diffFormatted || "00:00";

        allCost = recalculateAllCosts(
          data.money.move_cost.cost_type,
          timeStop,
          timeBreak,
          data.money.move_cost.travel,
          timeDiffDecimal,
          data.when.details.estimation_time,
          data.money.move_cost.minimum_time,
          value,

          data.move.discount_selected,
          data.money.discount.amount,
          data.money.discount.discount_type,

          data.move.discount2_selected,
          data.money.discount.amount2,
          data.money.discount.discount_type2,

          data.move.discount3_selected,
          data.money.discount.amount3,
          data.money.discount.discount_type3,

          data.move.fuel_cost_selected,
          data.money.fuel.amount,
          data.money.fuel.fuel_type,
          data.money.fuel.kilometers,

          data.move.insurance_selected,
          data.money.insurance.insurance_type,
          data.money.insurance.amount,
          data.money.insurance.valuation,

          data.move.packing_selected,
          data.money.packing_supplies.total_packing,

          data.move.other_cost_selected,
          data.money.other_cost.other_cost,

          data.move.surchage_selected,
          data.money.surcharge.surcharge,

          data.move.ferries_selected,
          data.money.ferries.amount,

          data.move.settlement_selected,
          data.money.settlement.amount,

          data.move.tip_selected,
          data.money.tip.tip_cost,

          data.money.desposit,
          data.money.payment,

          data.province_taxes,
          data.move.pst_checked,
          data.move.gst_hst_checked,
          data.where.location_to
        );

        const fieldsToUpdate = [
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][hourly_rate]`,
            value
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
            value: allCost.newMoveCost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount]`,
            value: allCost.newDiscount1Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount2]`,
            value: allCost.newDiscount2Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount3]`,
            value: allCost.newDiscount3Cost
          },
          {
            fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
            value: allCost.newFuelCost
          },
          {
            fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
            value: allCost.newInsuranceCost
          },
          {
            fieldId: `move_record[balance_due]`,
            value: allCost.newBalanceDue
          },
          {
            fieldId: `move_record[total_cost]`,
            value: allCost.newTotalCost
          },
          {
            fieldId: `move_record[gst_hst]`,
            value: allCost.hstTax
          },
          {
            fieldId: `move_record[pst]`,
            value: allCost.pstTax
          }
        ];

        this.props.updateMoveHourlyRate(
          data.move.id,
          fieldsToUpdate,
          value,
          allCost.newMoveCost,
          allCost.newDiscount1Cost,
          allCost.newDiscount2Cost,
          allCost.newDiscount3Cost,
          allCost.newFuelCost,
          allCost.newInsuranceCost,
          allCost.newTotalCost,
          allCost.hstTax,
          allCost.pstTax,
          allCost.newBalanceDue,
          timeBreak,
          timeDiffFormatted
        );
      }

      /** Discount */
      if (type === "discount_type") {
        timeStart = data.money.start_time;
        timeBreak = data.money.move_cost.breaks;
        timeStop = data.money.stop_time;
        timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
        timeDiffDecimal = timeDiff.diffInDecimal || 0;
        timeDiffFormatted = timeDiff.diffFormatted || "00:00";
        allCost = recalculateAllCosts(
          data.money.move_cost.cost_type,
          timeStop,
          timeBreak,
          data.money.move_cost.travel,
          timeDiffDecimal,
          data.when.details.estimation_time,
          data.money.move_cost.minimum_time,
          data.money.move_cost.hourly_rate,

          data.move.discount_selected,
          data.money.discount.amount,
          value,

          data.move.discount2_selected,
          data.money.discount.amount2,
          data.money.discount.discount_type2,

          data.move.discount3_selected,
          data.money.discount.amount3,
          data.money.discount.discount_type3,

          data.move.fuel_cost_selected,
          data.money.fuel.amount,
          data.money.fuel.fuel_type,
          data.money.fuel.kilometers,

          data.move.insurance_selected,
          data.money.insurance.insurance_type,
          data.money.insurance.amount,
          data.money.insurance.valuation,

          data.move.packing_selected,
          data.money.packing_supplies.total_packing,

          data.move.other_cost_selected,
          data.money.other_cost.other_cost,

          data.move.surchage_selected,
          data.money.surcharge.surcharge,

          data.move.ferries_selected,
          data.money.ferries.amount,

          data.move.settlement_selected,
          data.money.settlement.amount,

          data.move.tip_selected,
          data.money.tip.tip_cost,

          data.money.desposit,
          data.money.payment,

          data.province_taxes,
          data.move.pst_checked,
          data.move.gst_hst_checked,
          data.where.location_to
        );

        const fieldsToUpdate = [
          {
            fieldId: `discount[${data.money.move_cost.id}][discount_type]`,
            value
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
            value: allCost.newMoveCost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount]`,
            value: allCost.newDiscount1Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount2]`,
            value: allCost.newDiscount2Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount3]`,
            value: allCost.newDiscount3Cost
          },
          {
            fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
            value: allCost.newFuelCost
          },
          {
            fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
            value: allCost.newInsuranceCost
          },
          {
            fieldId: `move_record[balance_due]`,
            value: allCost.newBalanceDue
          },
          {
            fieldId: `move_record[total_cost]`,
            value: allCost.newTotalCost
          },
          {
            fieldId: `move_record[gst_hst]`,
            value: allCost.hstTax
          },
          {
            fieldId: `move_record[pst]`,
            value: allCost.pstTax
          }
        ];

        this.props.updateDiscount1Type(
          data.move.id,
          fieldsToUpdate,
          value,
          allCost.newMoveCost,
          allCost.newDiscount1Cost,
          allCost.newDiscount2Cost,
          allCost.newDiscount3Cost,
          allCost.newFuelCost,
          allCost.newInsuranceCost,
          allCost.newTotalCost,
          allCost.hstTax,
          allCost.pstTax,
          allCost.newBalanceDue
        );
      }

      if (type === "discount_type2") {
        timeStart = data.money.start_time;
        timeBreak = data.money.move_cost.breaks;
        timeStop = data.money.stop_time;
        timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
        timeDiffDecimal = timeDiff.diffInDecimal || 0;
        timeDiffFormatted = timeDiff.diffFormatted || "00:00";
        allCost = recalculateAllCosts(
          data.money.move_cost.cost_type,
          timeStop,
          timeBreak,
          data.money.move_cost.travel,
          timeDiffDecimal,
          data.when.details.estimation_time,
          data.money.move_cost.minimum_time,
          data.money.move_cost.hourly_rate,

          data.move.discount_selected,
          data.money.discount.amount,
          data.money.discount.discount_type,

          data.move.discount2_selected,
          data.money.discount.amount2,
          value,

          data.move.discount3_selected,
          data.money.discount.amount3,
          data.money.discount.discount_type3,

          data.move.fuel_cost_selected,
          data.money.fuel.amount,
          data.money.fuel.fuel_type,
          data.money.fuel.kilometers,

          data.move.insurance_selected,
          data.money.insurance.insurance_type,
          data.money.insurance.amount,
          data.money.insurance.valuation,

          data.move.packing_selected,
          data.money.packing_supplies.total_packing,

          data.move.other_cost_selected,
          data.money.other_cost.other_cost,

          data.move.surchage_selected,
          data.money.surcharge.surcharge,

          data.move.ferries_selected,
          data.money.ferries.amount,

          data.move.settlement_selected,
          data.money.settlement.amount,

          data.move.tip_selected,
          data.money.tip.tip_cost,

          data.money.desposit,
          data.money.payment,

          data.province_taxes,
          data.move.pst_checked,
          data.move.gst_hst_checked,
          data.where.location_to
        );

        const fieldsToUpdate = [
          {
            fieldId: `discount[${data.money.move_cost.id}][discount_type2]`,
            value
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
            value: allCost.newMoveCost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount]`,
            value: allCost.newDiscount1Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount2]`,
            value: allCost.newDiscount2Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount3]`,
            value: allCost.newDiscount3Cost
          },
          {
            fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
            value: allCost.newFuelCost
          },
          {
            fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
            value: allCost.newInsuranceCost
          },
          {
            fieldId: `move_record[balance_due]`,
            value: allCost.newBalanceDue
          },
          {
            fieldId: `move_record[total_cost]`,
            value: allCost.newTotalCost
          },
          {
            fieldId: `move_record[gst_hst]`,
            value: allCost.hstTax
          },
          {
            fieldId: `move_record[pst]`,
            value: allCost.pstTax
          }
        ];

        this.props.updateDiscount2Type(
          data.move.id,
          fieldsToUpdate,
          value,
          allCost.newMoveCost,
          allCost.newDiscount1Cost,
          allCost.newDiscount2Cost,
          allCost.newDiscount3Cost,
          allCost.newFuelCost,
          allCost.newInsuranceCost,
          allCost.newTotalCost,
          allCost.hstTax,
          allCost.pstTax,
          allCost.newBalanceDue
        );
      }

      if (type === "discount_type3") {
        timeStart = data.money.start_time;
        timeBreak = data.money.move_cost.breaks;
        timeStop = data.money.stop_time;
        timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
        timeDiffDecimal = timeDiff.diffInDecimal || 0;
        timeDiffFormatted = timeDiff.diffFormatted || "00:00";
        allCost = recalculateAllCosts(
          data.money.move_cost.cost_type,
          timeStop,
          timeBreak,
          data.money.move_cost.travel,
          timeDiffDecimal,
          data.when.details.estimation_time,
          data.money.move_cost.minimum_time,
          data.money.move_cost.hourly_rate,

          data.move.discount_selected,
          data.money.discount.amount,
          data.money.discount.discount_type,

          data.move.discount2_selected,
          data.money.discount.amount2,
          data.money.discount.discount_type2,

          data.move.discount3_selected,
          data.money.discount.amount3,
          value,

          data.move.fuel_cost_selected,
          data.money.fuel.amount,
          data.money.fuel.fuel_type,
          data.money.fuel.kilometers,

          data.move.insurance_selected,
          data.money.insurance.insurance_type,
          data.money.insurance.amount,
          data.money.insurance.valuation,

          data.move.packing_selected,
          data.money.packing_supplies.total_packing,

          data.move.other_cost_selected,
          data.money.other_cost.other_cost,

          data.move.surchage_selected,
          data.money.surcharge.surcharge,

          data.move.ferries_selected,
          data.money.ferries.amount,

          data.move.settlement_selected,
          data.money.settlement.amount,

          data.move.tip_selected,
          data.money.tip.tip_cost,

          data.money.desposit,
          data.money.payment,

          data.province_taxes,
          data.move.pst_checked,
          data.move.gst_hst_checked,
          data.where.location_to
        );

        const fieldsToUpdate = [
          {
            fieldId: `discount[${data.money.move_cost.id}][discount_type3]`,
            value
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
            value: allCost.newMoveCost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount]`,
            value: allCost.newDiscount1Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount2]`,
            value: allCost.newDiscount2Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount3]`,
            value: allCost.newDiscount3Cost
          },
          {
            fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
            value: allCost.newFuelCost
          },
          {
            fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
            value: allCost.newInsuranceCost
          },
          {
            fieldId: `move_record[balance_due]`,
            value: allCost.newBalanceDue
          },
          {
            fieldId: `move_record[total_cost]`,
            value: allCost.newTotalCost
          },
          {
            fieldId: `move_record[gst_hst]`,
            value: allCost.hstTax
          },
          {
            fieldId: `move_record[pst]`,
            value: allCost.pstTax
          }
        ];

        this.props.updateDiscount3Type(
          data.move.id,
          fieldsToUpdate,
          value,
          allCost.newMoveCost,
          allCost.newDiscount1Cost,
          allCost.newDiscount2Cost,
          allCost.newDiscount3Cost,
          allCost.newFuelCost,
          allCost.newInsuranceCost,
          allCost.newTotalCost,
          allCost.hstTax,
          allCost.pstTax,
          allCost.newBalanceDue
        );
      }

      if (type === "discount_amount") {
        value = value.replace("$", "");
        value = value.replace("%", "");
        value = value || 0;

        timeStart = data.money.start_time;
        timeBreak = data.money.move_cost.breaks;
        timeStop = data.money.stop_time;
        timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
        timeDiffDecimal = timeDiff.diffInDecimal || 0;
        timeDiffFormatted = timeDiff.diffFormatted || "00:00";
        allCost = recalculateAllCosts(
          data.money.move_cost.cost_type,
          timeStop,
          timeBreak,
          data.money.move_cost.travel,
          timeDiffDecimal,
          data.when.details.estimation_time,
          data.money.move_cost.minimum_time,
          data.money.move_cost.hourly_rate,

          data.move.discount_selected,
          value,
          data.money.discount.discount_type,

          data.move.discount2_selected,
          data.money.discount.amount2,
          data.money.discount.discount_type2,

          data.move.discount3_selected,
          data.money.discount.amount3,
          data.money.discount.discount_type3,

          data.move.fuel_cost_selected,
          data.money.fuel.amount,
          data.money.fuel.fuel_type,
          data.money.fuel.kilometers,

          data.move.insurance_selected,
          data.money.insurance.insurance_type,
          data.money.insurance.amount,
          data.money.insurance.valuation,

          data.move.packing_selected,
          data.money.packing_supplies.total_packing,

          data.move.other_cost_selected,
          data.money.other_cost.other_cost,

          data.move.surchage_selected,
          data.money.surcharge.surcharge,

          data.move.ferries_selected,
          data.money.ferries.amount,

          data.move.settlement_selected,
          data.money.settlement.amount,

          data.move.tip_selected,
          data.money.tip.tip_cost,

          data.money.desposit,
          data.money.payment,

          data.province_taxes,
          data.move.pst_checked,
          data.move.gst_hst_checked,
          data.where.location_to
        );

        const fieldsToUpdate = [
          {
            fieldId: `discount[${data.money.move_cost.id}][amount]`,
            value
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
            value: allCost.newMoveCost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount]`,
            value: allCost.newDiscount1Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount2]`,
            value: allCost.newDiscount2Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount3]`,
            value: allCost.newDiscount3Cost
          },
          {
            fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
            value: allCost.newFuelCost
          },
          {
            fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
            value: allCost.newInsuranceCost
          },
          {
            fieldId: `move_record[balance_due]`,
            value: allCost.newBalanceDue
          },
          {
            fieldId: `move_record[total_cost]`,
            value: allCost.newTotalCost
          },
          {
            fieldId: `move_record[gst_hst]`,
            value: allCost.hstTax
          },
          {
            fieldId: `move_record[pst]`,
            value: allCost.pstTax
          }
        ];

        this.props.updateDiscount1Amount(
          data.move.id,
          fieldsToUpdate,
          value,
          allCost.newMoveCost,
          allCost.newDiscount1Cost,
          allCost.newDiscount2Cost,
          allCost.newDiscount3Cost,
          allCost.newFuelCost,
          allCost.newInsuranceCost,
          allCost.newTotalCost,
          allCost.hstTax,
          allCost.pstTax,
          allCost.newBalanceDue
        );
      }

      if (type === "discount_amount2") {
        value = value.replace("$", "");
        value = value.replace("%", "");
        value = value || 0;

        timeStart = data.money.start_time;
        timeBreak = data.money.move_cost.breaks;
        timeStop = data.money.stop_time;
        timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
        timeDiffDecimal = timeDiff.diffInDecimal || 0;
        timeDiffFormatted = timeDiff.diffFormatted || "00:00";
        allCost = recalculateAllCosts(
          data.money.move_cost.cost_type,
          timeStop,
          timeBreak,
          data.money.move_cost.travel,
          timeDiffDecimal,
          data.when.details.estimation_time,
          data.money.move_cost.minimum_time,
          data.money.move_cost.hourly_rate,

          data.move.discount_selected,
          data.money.discount.amount,
          data.money.discount.discount_type,

          data.move.discount2_selected,
          value,
          data.money.discount.discount_type2,

          data.move.discount3_selected,
          data.money.discount.amount3,
          data.money.discount.discount_type3,

          data.move.fuel_cost_selected,
          data.money.fuel.amount,
          data.money.fuel.fuel_type,
          data.money.fuel.kilometers,

          data.move.insurance_selected,
          data.money.insurance.insurance_type,
          data.money.insurance.amount,
          data.money.insurance.valuation,

          data.move.packing_selected,
          data.money.packing_supplies.total_packing,

          data.move.other_cost_selected,
          data.money.other_cost.other_cost,

          data.move.surchage_selected,
          data.money.surcharge.surcharge,

          data.move.ferries_selected,
          data.money.ferries.amount,

          data.move.settlement_selected,
          data.money.settlement.amount,

          data.move.tip_selected,
          data.money.tip.tip_cost,

          data.money.desposit,
          data.money.payment,

          data.province_taxes,
          data.move.pst_checked,
          data.move.gst_hst_checked,
          data.where.location_to
        );

        const fieldsToUpdate = [
          {
            fieldId: `discount[${data.money.move_cost.id}][amount2]`,
            value
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
            value: allCost.newMoveCost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount]`,
            value: allCost.newDiscount1Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount2]`,
            value: allCost.newDiscount2Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount3]`,
            value: allCost.newDiscount3Cost
          },
          {
            fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
            value: allCost.newFuelCost
          },
          {
            fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
            value: allCost.newInsuranceCost
          },
          {
            fieldId: `move_record[balance_due]`,
            value: allCost.newBalanceDue
          },
          {
            fieldId: `move_record[total_cost]`,
            value: allCost.newTotalCost
          },
          {
            fieldId: `move_record[gst_hst]`,
            value: allCost.hstTax
          },
          {
            fieldId: `move_record[pst]`,
            value: allCost.pstTax
          }
        ];

        this.props.updateDiscount2Amount(
          data.move.id,
          fieldsToUpdate,
          value,
          allCost.newMoveCost,
          allCost.newDiscount1Cost,
          allCost.newDiscount2Cost,
          allCost.newDiscount3Cost,
          allCost.newFuelCost,
          allCost.newInsuranceCost,
          allCost.newTotalCost,
          allCost.hstTax,
          allCost.pstTax,
          allCost.newBalanceDue
        );
      }

      if (type === "discount_amount3") {
        value = value.replace("$", "");
        value = value.replace("%", "");
        value = value || 0;

        timeStart = data.money.start_time;
        timeBreak = data.money.move_cost.breaks;
        timeStop = data.money.stop_time;
        timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
        timeDiffDecimal = timeDiff.diffInDecimal || 0;
        timeDiffFormatted = timeDiff.diffFormatted || "00:00";
        allCost = recalculateAllCosts(
          data.money.move_cost.cost_type,
          timeStop,
          timeBreak,
          data.money.move_cost.travel,
          timeDiffDecimal,
          data.when.details.estimation_time,
          data.money.move_cost.minimum_time,
          data.money.move_cost.hourly_rate,

          data.move.discount_selected,
          data.money.discount.amount,
          data.money.discount.discount_type,

          data.move.discount2_selected,
          data.money.discount.amount2,
          data.money.discount.discount_type2,

          data.move.discount3_selected,
          value,
          data.money.discount.discount_type3,

          data.move.fuel_cost_selected,
          data.money.fuel.amount,
          data.money.fuel.fuel_type,
          data.money.fuel.kilometers,

          data.move.insurance_selected,
          data.money.insurance.insurance_type,
          data.money.insurance.amount,
          data.money.insurance.valuation,

          data.move.packing_selected,
          data.money.packing_supplies.total_packing,

          data.move.other_cost_selected,
          data.money.other_cost.other_cost,

          data.move.surchage_selected,
          data.money.surcharge.surcharge,

          data.move.ferries_selected,
          data.money.ferries.amount,

          data.move.settlement_selected,
          data.money.settlement.amount,

          data.move.tip_selected,
          data.money.tip.tip_cost,

          data.money.desposit,
          data.money.payment,

          data.province_taxes,
          data.move.pst_checked,
          data.move.gst_hst_checked,
          data.where.location_to
        );

        const fieldsToUpdate = [
          {
            fieldId: `discount[${data.money.move_cost.id}][amount3]`,
            value
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
            value: allCost.newMoveCost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount]`,
            value: allCost.newDiscount1Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount2]`,
            value: allCost.newDiscount2Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount3]`,
            value: allCost.newDiscount3Cost
          },
          {
            fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
            value: allCost.newFuelCost
          },
          {
            fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
            value: allCost.newInsuranceCost
          },
          {
            fieldId: `move_record[balance_due]`,
            value: allCost.newBalanceDue
          },
          {
            fieldId: `move_record[total_cost]`,
            value: allCost.newTotalCost
          },
          {
            fieldId: `move_record[gst_hst]`,
            value: allCost.hstTax
          },
          {
            fieldId: `move_record[pst]`,
            value: allCost.pstTax
          }
        ];

        this.props.updateDiscount3Amount(
          data.move.id,
          fieldsToUpdate,
          value,
          allCost.newMoveCost,
          allCost.newDiscount1Cost,
          allCost.newDiscount2Cost,
          allCost.newDiscount3Cost,
          allCost.newFuelCost,
          allCost.newInsuranceCost,
          allCost.newTotalCost,
          allCost.hstTax,
          allCost.pstTax,
          allCost.newBalanceDue
        );
      }

      if (type === "discount_notes") {
        const fieldsToUpdate = [
          {
            fieldId: `discount[${data.money.move_cost.id}][notes]`,
            value
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
            value: data.money.move_cost.move_cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount]`,
            value: data.money.discount.discount
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount2]`,
            value: data.money.discount.discount2
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount3]`,
            value: data.money.discount.discount3
          },
          {
            fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
            value: data.money.fuel.fuel_cost
          },
          {
            fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
            value: data.money.insurance.insurance_cost
          },
          {
            fieldId: `move_record[balance_due]`,
            value: data.move.balance_due
          },
          {
            fieldId: `move_record[total_cost]`,
            value: data.move.total_cost
          },
          {
            fieldId: `move_record[gst_hst]`,
            value: data.move.gst_hst
          },
          {
            fieldId: `move_record[pst]`,
            value: data.move.pst
          }
        ];

        this.props.updateDiscount1Notes(data.move.id, fieldsToUpdate, value);
      }

      if (type === "discount_notes2") {
        const fieldsToUpdate = [
          {
            fieldId: `discount[${data.money.move_cost.id}][notes2]`,
            value
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
            value: data.money.move_cost.move_cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount]`,
            value: data.money.discount.discount
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount2]`,
            value: data.money.discount.discount2
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount3]`,
            value: data.money.discount.discount3
          },
          {
            fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
            value: data.money.fuel.fuel_cost
          },
          {
            fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
            value: data.money.insurance.insurance_cost
          },
          {
            fieldId: `move_record[balance_due]`,
            value: data.move.balance_due
          },
          {
            fieldId: `move_record[total_cost]`,
            value: data.move.total_cost
          },
          {
            fieldId: `move_record[gst_hst]`,
            value: data.move.gst_hst
          },
          {
            fieldId: `move_record[pst]`,
            value: data.move.pst
          }
        ];

        this.props.updateDiscount2Notes(data.move.id, fieldsToUpdate, value);
      }

      if (type === "discount_notes3") {
        const fieldsToUpdate = [
          {
            fieldId: `discount[${data.money.move_cost.id}][notes3]`,
            value
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
            value: data.money.move_cost.move_cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount]`,
            value: data.money.discount.discount
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount2]`,
            value: data.money.discount.discount2
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount3]`,
            value: data.money.discount.discount3
          },
          {
            fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
            value: data.money.fuel.fuel_cost
          },
          {
            fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
            value: data.money.insurance.insurance_cost
          },
          {
            fieldId: `move_record[balance_due]`,
            value: data.move.balance_due
          },
          {
            fieldId: `move_record[total_cost]`,
            value: data.move.total_cost
          },
          {
            fieldId: `move_record[gst_hst]`,
            value: data.move.gst_hst
          },
          {
            fieldId: `move_record[pst]`,
            value: data.move.pst
          }
        ];

        this.props.updateDiscount3Notes(data.move.id, fieldsToUpdate, value);
      }

      /** Packing */
      if (type === "packing_description") {
        const fieldsToUpdate = [
          {
            fieldId: `packing[${data.money.move_cost.id}][packing_details]`,
            value
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
            value: data.money.move_cost.move_cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount]`,
            value: data.money.discount.discount
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount2]`,
            value: data.money.discount.discount2
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount3]`,
            value: data.money.discount.discount3
          },
          {
            fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
            value: data.money.fuel.fuel_cost
          },
          {
            fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
            value: data.money.insurance.insurance_cost
          },
          {
            fieldId: `move_record[balance_due]`,
            value: data.move.balance_due
          },
          {
            fieldId: `move_record[total_cost]`,
            value: data.move.total_cost
          },
          {
            fieldId: `move_record[gst_hst]`,
            value: data.move.gst_hst
          },
          {
            fieldId: `move_record[pst]`,
            value: data.move.pst
          }
        ];
        this.props.updateCharges(data.move.id, fieldsToUpdate);
      }

      if (type === "packing_amount") {
        value = value.replace("$", "");
        value = value.replace("%", "");
        value = value || 0;

        newTotalCost =
          parseFloat(data.move.total_cost || 0) -
          parseFloat(data.move.gst_hst || 0) -
          parseFloat(data.move.pst || 0);

        newTotalCost =
          parseFloat(newTotalCost || 0) -
          parseFloat(data.money.packing_supplies.total_packing || 0) +
          parseFloat(value || 0);

        // Calculate total taxes to show on app, provide to the function the total cost - the total tip (not affect on taxes calculation)
        const stopLocationListLength = data.where.location_to.length;
        const lastStopLocationProvince =
          stopLocationListLength > 0
            ? data.where.location_to[stopLocationListLength - 1].province
            : "";
        var { taxCost, pstTax, hstTax } = calculateTaxes(
          data.move.pst_checked,
          data.move.gst_hst_checked,
          data.province_taxes,
          lastStopLocationProvince,
          parseFloat(value || 0),
          newTotalCost - totalTip
        );

        totalCostWithTaxes =
          parseFloat(newTotalCost || 0) + parseFloat(taxCost || 0);

        newBalanceDue =
          parseFloat(data.move.balance_due || 0) -
          parseFloat(data.move.total_cost || 0) +
          parseFloat(totalCostWithTaxes || 0);

        const fieldsToUpdate = [
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][start]`,
            value: data.money.start_time
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][stop]`,
            value: data.money.stop_time
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][breaks]`,
            value: data.money.move_cost.breaks
          },
          {
            fieldId: `packing[${data.money.move_cost.id}][other]`,
            value
          },
          {
            fieldId: `packing[${data.money.move_cost.id}][total_packing]`,
            value
          },
          {
            fieldId: `move_record[total_cost]`,
            value: parseFloat(totalCostWithTaxes || 0)
          },
          {
            fieldId: `move_record[balance_due]`,
            value: parseFloat(newBalanceDue || 0)
          },
          {
            fieldId: `move_record[pst]`,
            value: parseFloat(pstTax || 0)
          },
          {
            fieldId: `move_record[gst_hst]`,
            value: parseFloat(hstTax || 0)
          }
        ];
        this.props.updatePackingAmount(
          data.move.id,
          fieldsToUpdate,
          parseFloat(value || 0),
          parseFloat(totalCostWithTaxes || 0),
          parseFloat(newBalanceDue || 0),
          parseFloat(pstTax || 0),
          parseFloat(hstTax || 0)
        );
      }

      /** Other Cost */
      if (type === "other_cost_description") {
        const fieldsToUpdate = [
          {
            fieldId: `other_cost[${data.money.move_cost.id}][description]`,
            value
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
            value: data.money.move_cost.move_cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount]`,
            value: data.money.discount.discount
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount2]`,
            value: data.money.discount.discount2
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount3]`,
            value: data.money.discount.discount3
          },
          {
            fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
            value: data.money.fuel.fuel_cost
          },
          {
            fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
            value: data.money.insurance.insurance_cost
          },
          {
            fieldId: `move_record[balance_due]`,
            value: data.move.balance_due
          },
          {
            fieldId: `move_record[total_cost]`,
            value: data.move.total_cost
          },
          {
            fieldId: `move_record[gst_hst]`,
            value: data.move.gst_hst
          },
          {
            fieldId: `move_record[pst]`,
            value: data.move.pst
          }
        ];

        // Update charges with mounted fieldsToUpdate Form
        // setTimeout required to fix iOS issue
        this.props.updateCharges(data.move.id, fieldsToUpdate);
      }

      if (type === "other_cost_amount") {
        value = value.replace("$", "");
        value = value.replace("%", "");
        value = value || 0;
        newTotalCost =
          parseFloat(data.move.total_cost) -
          parseFloat(data.move.gst_hst) -
          parseFloat(data.move.pst);
        newTotalCost =
          parseFloat(newTotalCost) -
          parseFloat(data.money.other_cost.other_cost || 0) +
          parseFloat(value);

        // Calculate total taxes to show on app, provide to the function the total cost - the total tip (not affect on taxes calculation)
        const stopLocationListLength = data.where.location_to.length;
        const lastStopLocationProvince =
          stopLocationListLength > 0
            ? data.where.location_to[stopLocationListLength - 1].province
            : "";
        var { taxCost, pstTax, hstTax } = calculateTaxes(
          data.move.pst_checked,
          data.move.gst_hst_checked,
          data.province_taxes,
          lastStopLocationProvince,
          data.money.packing_supplies.total_packing,
          newTotalCost - totalTip
        );

        totalCostWithTaxes = parseFloat(newTotalCost) + parseFloat(taxCost);
        newBalanceDue =
          parseFloat(data.move.balance_due) -
          parseFloat(data.move.total_cost) +
          parseFloat(totalCostWithTaxes);

        const fieldsToUpdate = [
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][start]`,
            value: data.money.start_time
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][stop]`,
            value: data.money.stop_time
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][breaks]`,
            value: data.money.move_cost.breaks
          },
          {
            fieldId: `other_cost[${data.money.move_cost.id}][other_cost]`,
            value
          },
          {
            fieldId: `move_record[total_cost]`,
            value: totalCostWithTaxes
          },
          {
            fieldId: `move_record[balance_due]`,
            value: newBalanceDue
          },
          {
            fieldId: `move_record[pst]`,
            value: pstTax
          },
          {
            fieldId: `move_record[gst_hst]`,
            value: hstTax
          }
        ];

        this.props.updateOtherCostAmount(
          data.move.id,
          fieldsToUpdate,
          value,
          totalCostWithTaxes,
          newBalanceDue,
          pstTax,
          hstTax
        );
      }

      /** Surcharge */
      if (type === "surcharge_description") {
        const fieldsToUpdate = [
          {
            fieldId: `surcharge[${data.money.move_cost.id}][description]`,
            value
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
            value: data.money.move_cost.move_cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount]`,
            value: data.money.discount.discount
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount2]`,
            value: data.money.discount.discount2
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount3]`,
            value: data.money.discount.discount3
          },
          {
            fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
            value: data.money.fuel.fuel_cost
          },
          {
            fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
            value: data.money.insurance.insurance_cost
          },
          {
            fieldId: `move_record[balance_due]`,
            value: data.move.balance_due
          },
          {
            fieldId: `move_record[total_cost]`,
            value: data.move.total_cost
          },
          {
            fieldId: `move_record[gst_hst]`,
            value: data.move.gst_hst
          },
          {
            fieldId: `move_record[pst]`,
            value: data.move.pst
          }
        ];
        this.props.updateCharges(data.move.id, fieldsToUpdate);
      }

      if (type === "surcharge_amount") {
        value = value.replace("$", "");
        value = value.replace("%", "");
        value = value || 0;

        newTotalCost =
          parseFloat(data.move.total_cost) -
          parseFloat(data.move.gst_hst) -
          parseFloat(data.move.pst);
        newTotalCost =
          parseFloat(newTotalCost) -
          parseFloat(data.money.surcharge.surcharge || 0) +
          parseFloat(value);

        // Calculate total taxes to show on app, provide to the function the total cost - the total tip (not affect on taxes calculation)
        const stopLocationListLength = data.where.location_to.length;
        const lastStopLocationProvince =
          stopLocationListLength > 0
            ? data.where.location_to[stopLocationListLength - 1].province
            : "";
        var { taxCost, pstTax, hstTax } = calculateTaxes(
          data.move.pst_checked,
          data.move.gst_hst_checked,
          data.province_taxes,
          lastStopLocationProvince,
          data.money.packing_supplies.total_packing,
          newTotalCost - totalTip
        );

        totalCostWithTaxes = parseFloat(newTotalCost) + parseFloat(taxCost);
        newBalanceDue =
          parseFloat(data.move.balance_due) -
          parseFloat(data.move.total_cost) +
          parseFloat(totalCostWithTaxes);

        const fieldsToUpdate = [
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][start]`,
            value: data.money.start_time
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][stop]`,
            value: data.money.stop_time
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][breaks]`,
            value: data.money.move_cost.breaks
          },
          {
            fieldId: `surcharge[${data.money.move_cost.id}][surcharge]`,
            value
          },
          {
            fieldId: `move_record[total_cost]`,
            value: totalCostWithTaxes
          },
          {
            fieldId: `move_record[balance_due]`,
            value: newBalanceDue
          },
          {
            fieldId: `move_record[pst]`,
            value: pstTax
          },
          {
            fieldId: `move_record[gst_hst]`,
            value: hstTax
          }
        ];

        this.props.updateSurchargeCostAmount(
          data.move.id,
          fieldsToUpdate,
          value,
          totalCostWithTaxes,
          newBalanceDue,
          pstTax,
          hstTax
        );
      }

      /** Fuel type */
      if (type === "fuel_type") {
        timeStart = data.money.start_time;
        timeBreak = data.money.move_cost.breaks;
        timeStop = data.money.stop_time;
        timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
        timeDiffDecimal = timeDiff.diffInDecimal || 0;
        timeDiffFormatted = timeDiff.diffFormatted || "00:00";
        allCost = recalculateAllCosts(
          data.money.move_cost.cost_type,
          timeStop,
          timeBreak,
          data.money.move_cost.travel,
          timeDiffDecimal,
          data.when.details.estimation_time,
          data.money.move_cost.minimum_time,
          data.money.move_cost.hourly_rate,

          data.move.discount_selected,
          data.money.discount.amount,
          data.money.discount.discount_type,

          data.move.discount2_selected,
          data.money.discount.amount2,
          data.money.discount.discount_type2,

          data.move.discount3_selected,
          data.money.discount.amount3,
          data.money.discount.discount_type3,

          data.move.fuel_cost_selected,
          data.money.fuel.amount,
          value,
          data.money.fuel.kilometers,

          data.move.insurance_selected,
          data.money.insurance.insurance_type,
          data.money.insurance.amount,
          data.money.insurance.valuation,

          data.move.packing_selected,
          data.money.packing_supplies.total_packing,

          data.move.other_cost_selected,
          data.money.other_cost.other_cost,

          data.move.surchage_selected,
          data.money.surcharge.surcharge,

          data.move.ferries_selected,
          data.money.ferries.amount,

          data.move.settlement_selected,
          data.money.settlement.amount,

          data.move.tip_selected,
          data.money.tip.tip_cost,

          data.money.desposit,
          data.money.payment,

          data.province_taxes,
          data.move.pst_checked,
          data.move.gst_hst_checked,
          data.where.location_to
        );

        const fieldsToUpdate = [
          {
            fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_type]`,
            value
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
            value: allCost.newMoveCost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount]`,
            value: allCost.newDiscount1Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount2]`,
            value: allCost.newDiscount2Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount3]`,
            value: allCost.newDiscount3Cost
          },
          {
            fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
            value: allCost.newFuelCost
          },
          {
            fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
            value: allCost.newInsuranceCost
          },
          {
            fieldId: `move_record[balance_due]`,
            value: allCost.newBalanceDue
          },
          {
            fieldId: `move_record[total_cost]`,
            value: allCost.newTotalCost
          },
          {
            fieldId: `move_record[gst_hst]`,
            value: allCost.hstTax
          },
          {
            fieldId: `move_record[pst]`,
            value: allCost.pstTax
          }
        ];

        this.props.updateFuelType(
          data.move.id,
          fieldsToUpdate,
          value,
          allCost.newMoveCost,
          allCost.newDiscount1Cost,
          allCost.newDiscount2Cost,
          allCost.newDiscount3Cost,
          allCost.newFuelCost,
          allCost.newInsuranceCost,
          allCost.newTotalCost,
          allCost.hstTax,
          allCost.pstTax,
          allCost.newBalanceDue
        );
      }

      /** Fuel amount */
      if (type === "fuel_amount") {
        value = value.replace("$", "");
        value = value.replace("%", "");
        value = value || 0;

        timeStart = data.money.start_time;
        timeBreak = data.money.move_cost.breaks;
        timeStop = data.money.stop_time;
        timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
        timeDiffDecimal = timeDiff.diffInDecimal || 0;
        timeDiffFormatted = timeDiff.diffFormatted || "00:00";
        allCost = recalculateAllCosts(
          data.money.move_cost.cost_type,
          timeStop,
          timeBreak,
          data.money.move_cost.travel,
          timeDiffDecimal,
          data.when.details.estimation_time,
          data.money.move_cost.minimum_time,
          data.money.move_cost.hourly_rate,

          data.move.discount_selected,
          data.money.discount.amount,
          data.money.discount.discount_type,

          data.move.discount2_selected,
          data.money.discount.amount2,
          data.money.discount.discount_type2,

          data.move.discount3_selected,
          data.money.discount.amount3,
          data.money.discount.discount_type3,

          data.move.fuel_cost_selected,
          value,
          data.money.fuel.fuel_type,
          data.money.fuel.kilometers,

          data.move.insurance_selected,
          data.money.insurance.insurance_type,
          data.money.insurance.amount,
          data.money.insurance.valuation,

          data.move.packing_selected,
          data.money.packing_supplies.total_packing,

          data.move.other_cost_selected,
          data.money.other_cost.other_cost,

          data.move.surchage_selected,
          data.money.surcharge.surcharge,

          data.move.ferries_selected,
          data.money.ferries.amount,

          data.move.settlement_selected,
          data.money.settlement.amount,

          data.move.tip_selected,
          data.money.tip.tip_cost,

          data.money.desposit,
          data.money.payment,

          data.province_taxes,
          data.move.pst_checked,
          data.move.gst_hst_checked,
          data.where.location_to
        );

        const fieldsToUpdate = [
          {
            fieldId: `fuel_cost[${data.money.move_cost.id}][amount]`,
            value
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
            value: allCost.newMoveCost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount]`,
            value: allCost.newDiscount1Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount2]`,
            value: allCost.newDiscount2Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount3]`,
            value: allCost.newDiscount3Cost
          },
          {
            fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
            value: allCost.newFuelCost
          },
          {
            fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
            value: allCost.newInsuranceCost
          },
          {
            fieldId: `move_record[balance_due]`,
            value: allCost.newBalanceDue
          },
          {
            fieldId: `move_record[total_cost]`,
            value: allCost.newTotalCost
          },
          {
            fieldId: `move_record[gst_hst]`,
            value: allCost.hstTax
          },
          {
            fieldId: `move_record[pst]`,
            value: allCost.pstTax
          }
        ];

        this.props.updateFuelAmount(
          data.move.id,
          fieldsToUpdate,
          value,
          allCost.newMoveCost,
          allCost.newDiscount1Cost,
          allCost.newDiscount2Cost,
          allCost.newDiscount3Cost,
          allCost.newFuelCost,
          allCost.newInsuranceCost,
          allCost.newTotalCost,
          allCost.hstTax,
          allCost.pstTax,
          allCost.newBalanceDue
        );
      }

      /** Fuel type */
      if (type === "fuel_kilometers") {
        value = value.replace("km", "");
        value = value || 0;
        timeStart = data.money.start_time;
        timeBreak = data.money.move_cost.breaks;
        timeStop = data.money.stop_time;
        timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
        timeDiffDecimal = timeDiff.diffInDecimal || 0;
        timeDiffFormatted = timeDiff.diffFormatted || "00:00";
        allCost = recalculateAllCosts(
          data.money.move_cost.cost_type,
          timeStop,
          timeBreak,
          data.money.move_cost.travel,
          timeDiffDecimal,
          data.when.details.estimation_time,
          data.money.move_cost.minimum_time,
          data.money.move_cost.hourly_rate,

          data.move.discount_selected,
          data.money.discount.amount,
          data.money.discount.discount_type,

          data.move.discount2_selected,
          data.money.discount.amount2,
          data.money.discount.discount_type2,

          data.move.discount3_selected,
          data.money.discount.amount3,
          data.money.discount.discount_type3,

          data.move.fuel_cost_selected,
          data.money.fuel.amount,
          data.money.fuel.fuel_type,
          value,

          data.move.insurance_selected,
          data.money.insurance.insurance_type,
          data.money.insurance.amount,
          data.money.insurance.valuation,

          data.move.packing_selected,
          data.money.packing_supplies.total_packing,

          data.move.other_cost_selected,
          data.money.other_cost.other_cost,

          data.move.surchage_selected,
          data.money.surcharge.surcharge,

          data.move.ferries_selected,
          data.money.ferries.amount,

          data.move.settlement_selected,
          data.money.settlement.amount,

          data.move.tip_selected,
          data.money.tip.tip_cost,

          data.money.desposit,
          data.money.payment,

          data.province_taxes,
          data.move.pst_checked,
          data.move.gst_hst_checked,
          data.where.location_to
        );

        const fieldsToUpdate = [
          {
            fieldId: `fuel_cost[${data.money.move_cost.id}][kilometers]`,
            value
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
            value: allCost.newMoveCost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount]`,
            value: allCost.newDiscount1Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount2]`,
            value: allCost.newDiscount2Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount3]`,
            value: allCost.newDiscount3Cost
          },
          {
            fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
            value: allCost.newFuelCost
          },
          {
            fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
            value: allCost.newInsuranceCost
          },
          {
            fieldId: `move_record[balance_due]`,
            value: allCost.newBalanceDue
          },
          {
            fieldId: `move_record[total_cost]`,
            value: allCost.newTotalCost
          },
          {
            fieldId: `move_record[gst_hst]`,
            value: allCost.hstTax
          },
          {
            fieldId: `move_record[pst]`,
            value: allCost.pstTax
          }
        ];

        this.props.updateFuelKilometers(
          data.move.id,
          fieldsToUpdate,
          value,
          allCost.newMoveCost,
          allCost.newDiscount1Cost,
          allCost.newDiscount2Cost,
          allCost.newDiscount3Cost,
          allCost.newFuelCost,
          allCost.newInsuranceCost,
          allCost.newTotalCost,
          allCost.hstTax,
          allCost.pstTax,
          allCost.newBalanceDue
        );
      }

      /** Insurance type */
      if (type === "insurance_type") {
        timeStart = data.money.start_time;
        timeBreak = data.money.move_cost.breaks;
        timeStop = data.money.stop_time;
        timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
        timeDiffDecimal = timeDiff.diffInDecimal || 0;
        timeDiffFormatted = timeDiff.diffFormatted || "00:00";
        allCost = recalculateAllCosts(
          data.money.move_cost.cost_type,
          timeStop,
          timeBreak,
          data.money.move_cost.travel,
          timeDiffDecimal,
          data.when.details.estimation_time,
          data.money.move_cost.minimum_time,
          data.money.move_cost.hourly_rate,

          data.move.discount_selected,
          data.money.discount.amount,
          data.money.discount.discount_type,

          data.move.discount2_selected,
          data.money.discount.amount2,
          data.money.discount.discount_type2,

          data.move.discount3_selected,
          data.money.discount.amount3,
          data.money.discount.discount_type3,

          data.move.fuel_cost_selected,
          data.money.fuel.amount,
          data.money.fuel.fuel_type,
          data.money.fuel.kilometers,

          data.move.insurance_selected,
          value,
          data.money.insurance.amount,
          data.money.insurance.valuation,

          data.move.packing_selected,
          data.money.packing_supplies.total_packing,

          data.move.other_cost_selected,
          data.money.other_cost.other_cost,

          data.move.surchage_selected,
          data.money.surcharge.surcharge,

          data.move.ferries_selected,
          data.money.ferries.amount,

          data.move.settlement_selected,
          data.money.settlement.amount,

          data.move.tip_selected,
          data.money.tip.tip_cost,

          data.money.desposit,
          data.money.payment,

          data.province_taxes,
          data.move.pst_checked,
          data.move.gst_hst_checked,
          data.where.location_to
        );

        const fieldsToUpdate = [
          {
            fieldId: `insurance[${data.money.move_cost.id}][insurance_type]`,
            value
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
            value: allCost.newMoveCost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount]`,
            value: allCost.newDiscount1Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount2]`,
            value: allCost.newDiscount2Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount3]`,
            value: allCost.newDiscount3Cost
          },
          {
            fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
            value: allCost.newFuelCost
          },
          {
            fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
            value: allCost.newInsuranceCost
          },
          {
            fieldId: `move_record[balance_due]`,
            value: allCost.newBalanceDue
          },
          {
            fieldId: `move_record[total_cost]`,
            value: allCost.newTotalCost
          },
          {
            fieldId: `move_record[gst_hst]`,
            value: allCost.hstTax
          },
          {
            fieldId: `move_record[pst]`,
            value: allCost.pstTax
          }
        ];

        this.props.updateInsuranceType(
          data.move.id,
          fieldsToUpdate,
          value,
          allCost.newMoveCost,
          allCost.newDiscount1Cost,
          allCost.newDiscount2Cost,
          allCost.newDiscount3Cost,
          allCost.newFuelCost,
          allCost.newInsuranceCost,
          allCost.newTotalCost,
          allCost.hstTax,
          allCost.pstTax,
          allCost.newBalanceDue
        );
      }

      /** Insurance amount */
      if (type === "insurance_amount") {
        value = value.replace("$", "");
        value = value.replace("%", "");
        value = value || 0;

        timeStart = data.money.start_time;
        timeBreak = data.money.move_cost.breaks;
        timeStop = data.money.stop_time;
        timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
        timeDiffDecimal = timeDiff.diffInDecimal || 0;
        timeDiffFormatted = timeDiff.diffFormatted || "00:00";
        allCost = recalculateAllCosts(
          data.money.move_cost.cost_type,
          timeStop,
          timeBreak,
          data.money.move_cost.travel,
          timeDiffDecimal,
          data.when.details.estimation_time,
          data.money.move_cost.minimum_time,
          data.money.move_cost.hourly_rate,

          data.move.discount_selected,
          data.money.discount.amount,
          data.money.discount.discount_type,

          data.move.discount2_selected,
          data.money.discount.amount2,
          data.money.discount.discount_type2,

          data.move.discount3_selected,
          data.money.discount.amount3,
          data.money.discount.discount_type3,

          data.move.fuel_cost_selected,
          data.money.fuel.amount,
          data.money.fuel.fuel_type,
          data.money.fuel.kilometers,

          data.move.insurance_selected,
          data.money.insurance.insurance_type,
          value,
          data.money.insurance.valuation,

          data.move.packing_selected,
          data.money.packing_supplies.total_packing,

          data.move.other_cost_selected,
          data.money.other_cost.other_cost,

          data.move.surchage_selected,
          data.money.surcharge.surcharge,

          data.move.ferries_selected,
          data.money.ferries.amount,

          data.move.settlement_selected,
          data.money.settlement.amount,

          data.move.tip_selected,
          data.money.tip.tip_cost,

          data.money.desposit,
          data.money.payment,

          data.province_taxes,
          data.move.pst_checked,
          data.move.gst_hst_checked,
          data.where.location_to
        );

        const fieldsToUpdate = [
          {
            fieldId: `insurance[${data.money.move_cost.id}][amount]`,
            value
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
            value: allCost.newMoveCost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount]`,
            value: allCost.newDiscount1Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount2]`,
            value: allCost.newDiscount2Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount3]`,
            value: allCost.newDiscount3Cost
          },
          {
            fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
            value: allCost.newFuelCost
          },
          {
            fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
            value: allCost.newInsuranceCost
          },
          {
            fieldId: `move_record[balance_due]`,
            value: allCost.newBalanceDue
          },
          {
            fieldId: `move_record[total_cost]`,
            value: allCost.newTotalCost
          },
          {
            fieldId: `move_record[gst_hst]`,
            value: allCost.hstTax
          },
          {
            fieldId: `move_record[pst]`,
            value: allCost.pstTax
          }
        ];

        this.props.updateInsuranceAmount(
          data.move.id,
          fieldsToUpdate,
          value,
          allCost.newMoveCost,
          allCost.newDiscount1Cost,
          allCost.newDiscount2Cost,
          allCost.newDiscount3Cost,
          allCost.newFuelCost,
          allCost.newInsuranceCost,
          allCost.newTotalCost,
          allCost.hstTax,
          allCost.pstTax,
          allCost.newBalanceDue
        );
      }

      /** Insurance valuation */
      if (type === "insurance_valuation") {
        timeStart = data.money.start_time;
        timeBreak = data.money.move_cost.breaks;
        timeStop = data.money.stop_time;
        timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
        timeDiffDecimal = timeDiff.diffInDecimal || 0;
        timeDiffFormatted = timeDiff.diffFormatted || "00:00";
        allCost = recalculateAllCosts(
          data.money.move_cost.cost_type,
          timeStop,
          timeBreak,
          data.money.move_cost.travel,
          timeDiffDecimal,
          data.when.details.estimation_time,
          data.money.move_cost.minimum_time,
          data.money.move_cost.hourly_rate,

          data.move.discount_selected,
          data.money.discount.amount,
          data.money.discount.discount_type,

          data.move.discount2_selected,
          data.money.discount.amount2,
          data.money.discount.discount_type2,

          data.move.discount3_selected,
          data.money.discount.amount3,
          data.money.discount.discount_type3,

          data.move.fuel_cost_selected,
          data.money.fuel.amount,
          data.money.fuel.fuel_type,
          data.money.fuel.kilometers,

          data.move.insurance_selected,
          data.money.insurance.insurance_type,
          data.money.insurance.amount,
          value,

          data.move.packing_selected,
          data.money.packing_supplies.total_packing,

          data.move.other_cost_selected,
          data.money.other_cost.other_cost,

          data.move.surchage_selected,
          data.money.surcharge.surcharge,

          data.move.ferries_selected,
          data.money.ferries.amount,

          data.move.settlement_selected,
          data.money.settlement.amount,

          data.move.tip_selected,
          data.money.tip.tip_cost,

          data.money.desposit,
          data.money.payment,

          data.province_taxes,
          data.move.pst_checked,
          data.move.gst_hst_checked,
          data.where.location_to
        );

        const fieldsToUpdate = [
          {
            fieldId: `insurance[${data.money.move_cost.id}][valuation]`,
            value
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
            value: allCost.newMoveCost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount]`,
            value: allCost.newDiscount1Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount2]`,
            value: allCost.newDiscount2Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount3]`,
            value: allCost.newDiscount3Cost
          },
          {
            fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
            value: allCost.newFuelCost
          },
          {
            fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
            value: allCost.newInsuranceCost
          },
          {
            fieldId: `move_record[balance_due]`,
            value: allCost.newBalanceDue
          },
          {
            fieldId: `move_record[total_cost]`,
            value: allCost.newTotalCost
          },
          {
            fieldId: `move_record[gst_hst]`,
            value: allCost.hstTax
          },
          {
            fieldId: `move_record[pst]`,
            value: allCost.pstTax
          }
        ];

        this.props.updateInsuranceValuation(
          data.move.id,
          fieldsToUpdate,
          value,
          allCost.newMoveCost,
          allCost.newDiscount1Cost,
          allCost.newDiscount2Cost,
          allCost.newDiscount3Cost,
          allCost.newFuelCost,
          allCost.newInsuranceCost,
          allCost.newTotalCost,
          allCost.hstTax,
          allCost.pstTax,
          allCost.newBalanceDue
        );
      }

      /** Ferry amount */
      if (type === "ferry_amount") {
        value = value.replace("$", "");
        value = value.replace("%", "");
        value = value || 0;

        newTotalCost =
          parseFloat(data.move.total_cost) -
          parseFloat(data.move.gst_hst) -
          parseFloat(data.move.pst);
        newTotalCost =
          parseFloat(newTotalCost) -
          parseFloat(data.money.ferries.amount || 0) +
          parseFloat(value);
        // Calculate total taxes to show on app, provide to the function the total cost - the total tip (not affect on taxes calculation)
        const stopLocationListLength = data.where.location_to.length;
        const lastStopLocationProvince =
          stopLocationListLength > 0
            ? data.where.location_to[stopLocationListLength - 1].province
            : "";
        var { taxCost, pstTax, hstTax } = calculateTaxes(
          data.move.pst_checked,
          data.move.gst_hst_checked,
          data.province_taxes,
          lastStopLocationProvince,
          data.money.packing_supplies.total_packing || 0,
          newTotalCost - totalTip
        );

        totalCostWithTaxes = parseFloat(newTotalCost) + parseFloat(taxCost);
        newBalanceDue =
          parseFloat(data.move.balance_due) -
          parseFloat(data.move.total_cost) +
          parseFloat(totalCostWithTaxes);
        const fieldsToUpdate = [
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][start]`,
            value: data.money.start_time
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][stop]`,
            value: data.money.stop_time
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][breaks]`,
            value: data.money.move_cost.breaks
          },
          {
            fieldId: `ferry[${data.money.ferries.id}][amount]`,
            value
          },
          {
            fieldId: `ferry[${data.money.ferries.id}][ferry_cost]`,
            value
          },
          {
            fieldId: `move_record[total_cost]`,
            value: totalCostWithTaxes
          },
          {
            fieldId: `move_record[balance_due]`,
            value: newBalanceDue
          },
          {
            fieldId: `move_record[pst]`,
            value: pstTax
          },
          {
            fieldId: `move_record[gst_hst]`,
            value: hstTax
          }
        ];

        this.props.updateFerryCostAmount(
          data.move.id,
          fieldsToUpdate,
          value,
          totalCostWithTaxes,
          newBalanceDue,
          pstTax,
          hstTax
        );
      }

      /** Tip */
      if (type === "tip_amount") {
        value = value.replace("$", "");
        value = value.replace("%", "");
        value = value || 0;

        newTotalCost =
          parseFloat(data.move.total_cost) -
          parseFloat(data.move.gst_hst) -
          parseFloat(data.move.pst);
        newTotalCost =
          parseFloat(newTotalCost) -
          parseFloat(data.money.tip.amount || 0) +
          parseFloat(value);
        // Calculate total taxes to show on app, provide to the function the total cost - the total tip (not affect on taxes calculation)
        const stopLocationListLength = data.where.location_to.length;
        const lastStopLocationProvince =
          stopLocationListLength > 0
            ? data.where.location_to[stopLocationListLength - 1].province
            : "";
        var { taxCost, pstTax, hstTax } = calculateTaxes(
          data.move.pst_checked,
          data.move.gst_hst_checked,
          data.province_taxes,
          lastStopLocationProvince,
          data.money.packing_supplies.total_packing || 0,
          newTotalCost - value
        );
        totalCostWithTaxes = parseFloat(newTotalCost) + parseFloat(taxCost);
        newBalanceDue =
          parseFloat(data.move.balance_due) -
          parseFloat(data.move.total_cost) +
          parseFloat(totalCostWithTaxes);
        const fieldsToUpdate = [
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][start]`,
            value: data.money.start_time
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][stop]`,
            value: data.money.stop_time
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][breaks]`,
            value: data.money.move_cost.breaks
          },
          {
            fieldId: `tip[${data.money.tip.id}][amount]`,
            value
          },
          {
            fieldId: `tip[${data.money.tip.id}][tip_cost]`,
            value
          },
          {
            fieldId: `move_record[total_cost]`,
            value: totalCostWithTaxes
          },
          {
            fieldId: `move_record[balance_due]`,
            value: newBalanceDue
          },
          {
            fieldId: `move_record[pst]`,
            value: pstTax
          },
          {
            fieldId: `move_record[gst_hst]`,
            value: hstTax
          }
        ];

        this.props.updateTipCostAmount(
          data.move.id,
          fieldsToUpdate,
          value,
          totalCostWithTaxes,
          newBalanceDue,
          pstTax,
          hstTax
        );
      }

      /** Settlement */
      if (type === "settlement_amount") {
        // Split value to get confirmation (eg. true_$12345, false_12345)
        const splittedSettlement = value && value.split("_");
        const sendConfirm =
          splittedSettlement.length > 0 ? splittedSettlement[0] : "";
        value = splittedSettlement.length > 0 ? splittedSettlement[1] : 0;
        value = value.replace("$", "");
        value = value || 0;

        newTotalCost =
          parseFloat(data.move.total_cost) -
          parseFloat(data.move.gst_hst) -
          parseFloat(data.move.pst);
        newTotalCost =
          parseFloat(newTotalCost) +
          parseFloat(data.money.settlement.amount || 0) -
          parseFloat(value);
        // Calculate total taxes to show on app, provide to the function the total cost - the total tip (not affect on taxes calculation)
        const stopLocationListLength = data.where.location_to.length;
        const lastStopLocationProvince =
          stopLocationListLength > 0
            ? data.where.location_to[stopLocationListLength - 1].province
            : "";
        var { taxCost, pstTax, hstTax } = calculateTaxes(
          data.move.pst_checked,
          data.move.gst_hst_checked,
          data.province_taxes,
          lastStopLocationProvince,
          data.money.packing_supplies.total_packing || 0,
          newTotalCost - data.money.tip.tip_cost
        );
        totalCostWithTaxes = parseFloat(newTotalCost) + parseFloat(taxCost);
        newBalanceDue =
          parseFloat(data.move.balance_due) -
          parseFloat(data.move.total_cost) +
          parseFloat(totalCostWithTaxes);
        const fieldsToUpdate = [
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][start]`,
            value: data.money.start_time
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][stop]`,
            value: data.money.stop_time
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][breaks]`,
            value: data.money.move_cost.breaks
          },
          {
            fieldId: `settlement[${data.money.settlement.id}][amount]`,
            value
          },
          {
            fieldId: `move_record[total_cost]`,
            value: totalCostWithTaxes
          },
          {
            fieldId: `move_record[balance_due]`,
            value: newBalanceDue
          },
          {
            fieldId: `move_record[pst]`,
            value: pstTax
          },
          {
            fieldId: `move_record[gst_hst]`,
            value: hstTax
          }
        ];

        this.props.updateSettlementCostAmount(
          data.move.id,
          data.money.settlement.id,
          fieldsToUpdate,
          value,
          totalCostWithTaxes,
          newBalanceDue,
          pstTax,
          hstTax,
          sendConfirm
        );
      }

      /** Insurance valuation */
      if (type === "deposit") {
        value = value.replace("$", "");
        value = value || 0;
        timeStart = data.money.start_time;
        timeBreak = data.money.move_cost.breaks;
        timeStop = data.money.stop_time;
        timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
        timeDiffDecimal = timeDiff.diffInDecimal || 0;
        timeDiffFormatted = timeDiff.diffFormatted || "00:00";
        allCost = recalculateAllCosts(
          data.money.move_cost.cost_type,
          timeStop,
          timeBreak,
          data.money.move_cost.travel,
          timeDiffDecimal,
          data.when.details.estimation_time,
          data.money.move_cost.minimum_time,
          data.money.move_cost.hourly_rate,

          data.move.discount_selected,
          data.money.discount.amount,
          data.money.discount.discount_type,

          data.move.discount2_selected,
          data.money.discount.amount2,
          data.money.discount.discount_type2,

          data.move.discount3_selected,
          data.money.discount.amount3,
          data.money.discount.discount_type3,

          data.move.fuel_cost_selected,
          data.money.fuel.amount,
          data.money.fuel.fuel_type,
          data.money.fuel.kilometers,

          data.move.insurance_selected,
          data.money.insurance.insurance_type,
          data.money.insurance.amount,
          data.money.insurance.valuation,

          data.move.packing_selected,
          data.money.packing_supplies.total_packing,

          data.move.other_cost_selected,
          data.money.other_cost.other_cost,

          data.move.surchage_selected,
          data.money.surcharge.surcharge,

          data.move.ferries_selected,
          data.money.ferries.amount,

          data.move.settlement_selected,
          data.money.settlement.amount,

          data.move.tip_selected,
          data.money.tip.tip_cost,

          value,
          data.money.payment,

          data.province_taxes,
          data.move.pst_checked,
          data.move.gst_hst_checked,
          data.where.location_to
        );

        const fieldsToUpdate = [
          {
            fieldId: `move_record[deposit]`,
            value
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
            value: allCost.newMoveCost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount]`,
            value: allCost.newDiscount1Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount2]`,
            value: allCost.newDiscount2Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount3]`,
            value: allCost.newDiscount3Cost
          },
          {
            fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
            value: allCost.newFuelCost
          },
          {
            fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
            value: allCost.newInsuranceCost
          },
          {
            fieldId: `move_record[balance_due]`,
            value: allCost.newBalanceDue
          },
          {
            fieldId: `move_record[total_cost]`,
            value: allCost.newTotalCost
          },
          {
            fieldId: `move_record[gst_hst]`,
            value: allCost.hstTax
          },
          {
            fieldId: `move_record[pst]`,
            value: allCost.pstTax
          }
        ];

        this.props.updateDeposit(
          data.move.id,
          fieldsToUpdate,
          value,
          allCost.newMoveCost,
          allCost.newDiscount1Cost,
          allCost.newDiscount2Cost,
          allCost.newDiscount3Cost,
          allCost.newFuelCost,
          allCost.newInsuranceCost,
          allCost.newTotalCost,
          allCost.hstTax,
          allCost.pstTax,
          allCost.newBalanceDue
        );
      }

      /** Tax gst checked */
      if (type === "tax_gst_checked") {
        timeStart = data.money.start_time;
        timeBreak = data.money.move_cost.breaks;
        timeStop = data.money.stop_time;
        timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
        timeDiffDecimal = timeDiff.diffInDecimal || 0;
        timeDiffFormatted = timeDiff.diffFormatted || "00:00";
        allCost = recalculateAllCosts(
          data.money.move_cost.cost_type,
          timeStop,
          timeBreak,
          data.money.move_cost.travel,
          timeDiffDecimal,
          data.when.details.estimation_time,
          data.money.move_cost.minimum_time,
          data.money.move_cost.hourly_rate,

          data.move.discount_selected,
          data.money.discount.amount,
          data.money.discount.discount_type,

          data.move.discount2_selected,
          data.money.discount.amount2,
          data.money.discount.discount_type2,

          data.move.discount3_selected,
          data.money.discount.amount3,
          data.money.discount.discount_type3,

          data.move.fuel_cost_selected,
          data.money.fuel.amount,
          data.money.fuel.fuel_type,
          data.money.fuel.kilometers,

          data.move.insurance_selected,
          data.money.insurance.insurance_type,
          data.money.insurance.amount,
          data.money.insurance.valuation,

          data.move.packing_selected,
          data.money.packing_supplies.total_packing,

          data.move.other_cost_selected,
          data.money.other_cost.other_cost,

          data.move.surchage_selected,
          data.money.surcharge.surcharge,

          data.move.ferries_selected,
          data.money.ferries.amount,

          data.move.settlement_selected,
          data.money.settlement.amount,

          data.move.tip_selected,
          data.money.tip.tip_cost,

          data.money.desposit,
          data.money.payment,

          data.province_taxes,
          data.move.pst_checked,
          value,
          data.where.location_to
        );

        const fieldsToUpdate = [
          {
            fieldId: `move_record[gst_hst_checked]`,
            value
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
            value: allCost.newMoveCost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount]`,
            value: allCost.newDiscount1Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount2]`,
            value: allCost.newDiscount2Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount3]`,
            value: allCost.newDiscount3Cost
          },
          {
            fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
            value: allCost.newFuelCost
          },
          {
            fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
            value: allCost.newInsuranceCost
          },
          {
            fieldId: `move_record[balance_due]`,
            value: allCost.newBalanceDue
          },
          {
            fieldId: `move_record[total_cost]`,
            value: allCost.newTotalCost
          },
          {
            fieldId: `move_record[gst_hst]`,
            value: allCost.hstTax
          },
          {
            fieldId: `move_record[pst]`,
            value: allCost.pstTax
          }
        ];

        this.props.updateGstTaxChecked(
          data.move.id,
          fieldsToUpdate,
          value,
          allCost.newMoveCost,
          allCost.newDiscount1Cost,
          allCost.newDiscount2Cost,
          allCost.newDiscount3Cost,
          allCost.newFuelCost,
          allCost.newInsuranceCost,
          allCost.newTotalCost,
          allCost.hstTax,
          allCost.pstTax,
          allCost.newBalanceDue
        );
      }

      /** Tax gst checked */
      if (type === "tax_pst_checked") {
        timeStart = data.money.start_time;
        timeBreak = data.money.move_cost.breaks;
        timeStop = data.money.stop_time;
        timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
        timeDiffDecimal = timeDiff.diffInDecimal || 0;
        timeDiffFormatted = timeDiff.diffFormatted || "00:00";
        allCost = recalculateAllCosts(
          data.money.move_cost.cost_type,
          timeStop,
          timeBreak,
          data.money.move_cost.travel,
          timeDiffDecimal,
          data.when.details.estimation_time,
          data.money.move_cost.minimum_time,
          data.money.move_cost.hourly_rate,

          data.move.discount_selected,
          data.money.discount.amount,
          data.money.discount.discount_type,

          data.move.discount2_selected,
          data.money.discount.amount2,
          data.money.discount.discount_type2,

          data.move.discount3_selected,
          data.money.discount.amount3,
          data.money.discount.discount_type3,

          data.move.fuel_cost_selected,
          data.money.fuel.amount,
          data.money.fuel.fuel_type,
          data.money.fuel.kilometers,

          data.move.insurance_selected,
          data.money.insurance.insurance_type,
          data.money.insurance.amount,
          data.money.insurance.valuation,

          data.move.packing_selected,
          data.money.packing_supplies.total_packing,

          data.move.other_cost_selected,
          data.money.other_cost.other_cost,

          data.move.surchage_selected,
          data.money.surcharge.surcharge,

          data.move.ferries_selected,
          data.money.ferries.amount,

          data.move.settlement_selected,
          data.money.settlement.amount,

          data.move.tip_selected,
          data.money.tip.tip_cost,

          data.money.desposit,
          data.money.payment,

          data.province_taxes,
          value,
          data.move.gst_hst_checked,
          data.where.location_to
        );

        const fieldsToUpdate = [
          {
            fieldId: `move_record[pst_checked]`,
            value
          },
          {
            fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
            value: allCost.newMoveCost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount]`,
            value: allCost.newDiscount1Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount2]`,
            value: allCost.newDiscount2Cost
          },
          {
            fieldId: `discount[${data.money.move_cost.id}][discount3]`,
            value: allCost.newDiscount3Cost
          },
          {
            fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
            value: allCost.newFuelCost
          },
          {
            fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
            value: allCost.newInsuranceCost
          },
          {
            fieldId: `move_record[balance_due]`,
            value: allCost.newBalanceDue
          },
          {
            fieldId: `move_record[total_cost]`,
            value: allCost.newTotalCost
          },
          {
            fieldId: `move_record[gst_hst]`,
            value: allCost.hstTax
          },
          {
            fieldId: `move_record[pst]`,
            value: allCost.pstTax
          }
        ];

        this.props.updatePstTaxChecked(
          data.move.id,
          fieldsToUpdate,
          value,
          allCost.newMoveCost,
          allCost.newDiscount1Cost,
          allCost.newDiscount2Cost,
          allCost.newDiscount3Cost,
          allCost.newFuelCost,
          allCost.newInsuranceCost,
          allCost.newTotalCost,
          allCost.hstTax,
          allCost.pstTax,
          allCost.newBalanceDue
        );
      }
    }, 1500);
  }

  /**
   * Manage onPressOk, start, stop, break
   * @param {*} action
   * @param {*} date
   */
  onPressOk = (action, date) => {
    let time;
    let minimumTotalTime;
    let estimatedWorkTime;
    let timeConverted;
    let timeStart;
    let timeStop;
    let timeBreak;
    let timeDiff;
    let timeTravel;
    let timeDiffDecimal;
    let timeDiffFormatted;
    let balanceDue;
    let allCost;
    const { data } = this.state;
    switch (action) {
      // When confirm, start action and update the response, with received_pending=true
      case "confirm":
        this.props.setConfirmAction(data.move.id);
        break;
      // When confirm,   update_move action and update the sub_state manually because the API not return that value CHECK AGAIN
      case "start":
        time = `${(date.getHours() < 10 ? "0" : "") +
          date.getHours()}:${(date.getMinutes() < 10 ? "0" : "") +
          date.getMinutes()} hs`;
        timeConverted = tConv24(time);

        timeStart = timeConverted;
        timeStop = data.money.stop_time;

        timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
        timeDiffDecimal = timeDiff.diffInDecimal || 0;
        timeDiffFormatted = timeDiff.diffFormatted || "00:00";

        allCost = recalculateAllCosts(
          data.money.move_cost.cost_type,
          timeStop,
          data.money.move_cost.breaks,
          data.money.move_cost.travel,
          timeDiffDecimal,
          data.when.details.estimation_time,
          data.money.move_cost.minimum_time,
          data.money.move_cost.hourly_rate,

          data.move.discount_selected,
          data.money.discount.amount,
          data.money.discount.discount_type,

          data.move.discount2_selected,
          data.money.discount.amount2,
          data.money.discount.discount_type2,

          data.move.discount3_selected,
          data.money.discount.amount3,
          data.money.discount.discount_type3,

          data.move.fuel_cost_selected,
          data.money.fuel.amount,
          data.money.fuel.fuel_type,
          data.money.fuel.kilometers,

          data.move.insurance_selected,
          data.money.insurance.insurance_type,
          data.money.insurance.amount,
          data.money.insurance.valuation,

          data.move.packing_selected,
          data.money.packing_supplies.total_packing,

          data.move.other_cost_selected,
          data.money.other_cost.other_cost,

          data.move.surchage_selected,
          data.money.surcharge.surcharge,

          data.move.ferries_selected,
          data.money.ferries.amount,

          data.move.settlement_selected,
          data.money.settlement.amount,

          data.move.tip_selected,
          data.money.tip.tip_cost,

          data.money.desposit,
          data.money.payment,

          data.province_taxes,
          data.move.pst_checked,
          data.move.gst_hst_checked,
          data.where.location_to
        );

        this.props.setCostHourlyStartAction(
          data.move.id,
          data.money.move_cost.id,
          allCost.newMoveCost,
          allCost.newDiscount1Cost,
          allCost.newDiscount2Cost,
          allCost.newDiscount3Cost,
          allCost.newFuelCost,
          allCost.newInsuranceCost,
          allCost.newTotalCost,
          allCost.hstTax,
          allCost.pstTax,
          allCost.newBalanceDue,
          timeStart,
          // If time stop already set, then the substage will be the same
          timeStop ? "Stop" : "Start",
          timeDiffFormatted
        );
        break;
      case "min_total_time":
        time = `${(date.getHours() < 10 ? "0" : "") +
          date.getHours()}:${(date.getMinutes() < 10 ? "0" : "") +
          date.getMinutes()}`;

        timeStart = data.money.start_time;
        timeStop = data.money.stop_time;
        timeTravel = data.money.move_cost.travel;
        minimumTotalTime = time;
        timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
        timeDiffDecimal = timeDiff.diffInDecimal || 0;
        timeDiffFormatted = timeDiff.diffFormatted || "00:00";

        allCost = recalculateAllCosts(
          data.money.move_cost.cost_type,
          timeStop,
          data.money.move_cost.breaks,
          timeTravel,
          timeDiffDecimal,
          data.when.details.estimation_time,
          minimumTotalTime,
          data.money.move_cost.hourly_rate,

          data.move.discount_selected,
          data.money.discount.amount,
          data.money.discount.discount_type,

          data.move.discount2_selected,
          data.money.discount.amount2,
          data.money.discount.discount_type2,

          data.move.discount3_selected,
          data.money.discount.amount3,
          data.money.discount.discount_type3,

          data.move.fuel_cost_selected,
          data.money.fuel.amount,
          data.money.fuel.fuel_type,
          data.money.fuel.kilometers,

          data.move.insurance_selected,
          data.money.insurance.insurance_type,
          data.money.insurance.amount,
          data.money.insurance.valuation,

          data.move.packing_selected,
          data.money.packing_supplies.total_packing,

          data.move.other_cost_selected,
          data.money.other_cost.other_cost,

          data.move.surchage_selected,
          data.money.surcharge.surcharge,

          data.move.ferries_selected,
          data.money.ferries.amount,

          data.move.settlement_selected,
          data.money.settlement.amount,

          data.move.tip_selected,
          data.money.tip.tip_cost,

          data.money.desposit,
          data.money.payment,

          data.province_taxes,
          data.move.pst_checked,
          data.move.gst_hst_checked,
          data.where.location_to
        );

        this.props.setMinimumTotalTimeAction(
          data.move.id,
          data.money.move_cost.id,
          allCost.newMoveCost,
          allCost.newDiscount1Cost,
          allCost.newDiscount2Cost,
          allCost.newDiscount3Cost,
          allCost.newFuelCost,
          allCost.newInsuranceCost,
          allCost.newTotalCost,
          allCost.hstTax,
          allCost.pstTax,
          allCost.newBalanceDue,
          minimumTotalTime,
          timeDiffFormatted
        );
        break;
      case "estimated_work_time":
        time = `${(date.getHours() < 10 ? "0" : "") +
          date.getHours()}:${(date.getMinutes() < 10 ? "0" : "") +
          date.getMinutes()}`;

        timeStart = data.money.start_time;
        timeStop = data.money.stop_time;
        timeTravel = data.money.move_cost.travel;
        estimatedWorkTime = time;
        timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
        timeDiffDecimal = timeDiff.diffInDecimal || 0;
        timeDiffFormatted = timeDiff.diffFormatted || "00:00";

        allCost = recalculateAllCosts(
          data.money.move_cost.cost_type,
          timeStop,
          data.money.move_cost.breaks,
          timeTravel,
          timeDiffDecimal,
          estimatedWorkTime,
          data.money.move_cost.minimum_time,
          data.money.move_cost.hourly_rate,

          data.move.discount_selected,
          data.money.discount.amount,
          data.money.discount.discount_type,

          data.move.discount2_selected,
          data.money.discount.amount2,
          data.money.discount.discount_type2,

          data.move.discount3_selected,
          data.money.discount.amount3,
          data.money.discount.discount_type3,

          data.move.fuel_cost_selected,
          data.money.fuel.amount,
          data.money.fuel.fuel_type,
          data.money.fuel.kilometers,

          data.move.insurance_selected,
          data.money.insurance.insurance_type,
          data.money.insurance.amount,
          data.money.insurance.valuation,

          data.move.packing_selected,
          data.money.packing_supplies.total_packing,

          data.move.other_cost_selected,
          data.money.other_cost.other_cost,

          data.move.surchage_selected,
          data.money.surcharge.surcharge,

          data.move.ferries_selected,
          data.money.ferries.amount,

          data.move.settlement_selected,
          data.money.settlement.amount,

          data.move.tip_selected,
          data.money.tip.tip_cost,

          data.money.desposit,
          data.money.payment,

          data.province_taxes,
          data.move.pst_checked,
          data.move.gst_hst_checked,
          data.where.location_to
        );

        this.props.setEstimatedWorkTimeAction(
          data.move.id,
          data.money.move_cost.id,
          allCost.newMoveCost,
          allCost.newDiscount1Cost,
          allCost.newDiscount2Cost,
          allCost.newDiscount3Cost,
          allCost.newFuelCost,
          allCost.newInsuranceCost,
          allCost.newTotalCost,
          allCost.hstTax,
          allCost.pstTax,
          allCost.newBalanceDue,
          estimatedWorkTime,
          timeDiffFormatted
        );
        break;
      case "break":
        time = `${(date.getHours() < 10 ? "0" : "") +
          date.getHours()}:${(date.getMinutes() < 10 ? "0" : "") +
          date.getMinutes()}`;

        timeStart = data.money.start_time;
        timeStop = data.money.stop_time;
        timeBreak = time;

        timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
        timeDiffDecimal = timeDiff.diffInDecimal || 0;
        timeDiffFormatted = timeDiff.diffFormatted || "00:00";

        allCost = recalculateAllCosts(
          data.money.move_cost.cost_type,
          timeStop,
          timeBreak,
          data.money.move_cost.travel,
          timeDiffDecimal,
          data.when.details.estimation_time,
          data.money.move_cost.minimum_time,
          data.money.move_cost.hourly_rate,

          data.move.discount_selected,
          data.money.discount.amount,
          data.money.discount.discount_type,

          data.move.discount2_selected,
          data.money.discount.amount2,
          data.money.discount.discount_type2,

          data.move.discount3_selected,
          data.money.discount.amount3,
          data.money.discount.discount_type3,

          data.move.fuel_cost_selected,
          data.money.fuel.amount,
          data.money.fuel.fuel_type,
          data.money.fuel.kilometers,

          data.move.insurance_selected,
          data.money.insurance.insurance_type,
          data.money.insurance.amount,
          data.money.insurance.valuation,

          data.move.packing_selected,
          data.money.packing_supplies.total_packing,

          data.move.other_cost_selected,
          data.money.other_cost.other_cost,

          data.move.surchage_selected,
          data.money.surcharge.surcharge,

          data.move.ferries_selected,
          data.money.ferries.amount,

          data.move.settlement_selected,
          data.money.settlement.amount,

          data.move.tip_selected,
          data.money.tip.tip_cost,

          data.money.desposit,
          data.money.payment,

          data.province_taxes,
          data.move.pst_checked,
          data.move.gst_hst_checked,
          data.where.location_to
        );

        this.props.setCostHourlyBreakAction(
          data.move.id,
          data.money.move_cost.id,
          allCost.newMoveCost,
          allCost.newDiscount1Cost,
          allCost.newDiscount2Cost,
          allCost.newDiscount3Cost,
          allCost.newFuelCost,
          allCost.newInsuranceCost,
          allCost.newTotalCost,
          allCost.hstTax,
          allCost.pstTax,
          allCost.newBalanceDue,
          timeBreak,
          timeDiffFormatted
        );
        break;
      case "travel":
        time = `${(date.getHours() < 10 ? "0" : "") +
          date.getHours()}:${(date.getMinutes() < 10 ? "0" : "") +
          date.getMinutes()}`;

        timeStart = data.money.start_time;
        timeStop = data.money.stop_time;
        timeTravel = time;

        timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
        timeDiffDecimal = timeDiff.diffInDecimal || 0;
        timeDiffFormatted = timeDiff.diffFormatted || "00:00";

        allCost = recalculateAllCosts(
          data.money.move_cost.cost_type,
          timeStop,
          data.money.move_cost.breaks,
          timeTravel,
          timeDiffDecimal,
          data.when.details.estimation_time,
          data.money.move_cost.minimum_time,
          data.money.move_cost.hourly_rate,

          data.move.discount_selected,
          data.money.discount.amount,
          data.money.discount.discount_type,

          data.move.discount2_selected,
          data.money.discount.amount2,
          data.money.discount.discount_type2,

          data.move.discount3_selected,
          data.money.discount.amount3,
          data.money.discount.discount_type3,

          data.move.fuel_cost_selected,
          data.money.fuel.amount,
          data.money.fuel.fuel_type,
          data.money.fuel.kilometers,

          data.move.insurance_selected,
          data.money.insurance.insurance_type,
          data.money.insurance.amount,
          data.money.insurance.valuation,

          data.move.packing_selected,
          data.money.packing_supplies.total_packing,

          data.move.other_cost_selected,
          data.money.other_cost.other_cost,

          data.move.surchage_selected,
          data.money.surcharge.surcharge,

          data.move.ferries_selected,
          data.money.ferries.amount,

          data.move.settlement_selected,
          data.money.settlement.amount,

          data.move.tip_selected,
          data.money.tip.tip_cost,

          data.money.desposit,
          data.money.payment,

          data.province_taxes,
          data.move.pst_checked,
          data.move.gst_hst_checked,
          data.where.location_to
        );

        this.props.setCostHourlyTravelAction(
          data.move.id,
          data.money.move_cost.id,
          allCost.newMoveCost,
          allCost.newDiscount1Cost,
          allCost.newDiscount2Cost,
          allCost.newDiscount3Cost,
          allCost.newFuelCost,
          allCost.newInsuranceCost,
          allCost.newTotalCost,
          allCost.hstTax,
          allCost.pstTax,
          allCost.newBalanceDue,
          timeTravel,
          timeDiffFormatted
        );
        break;
      case "stop":
        time = `${(date.getHours() < 10 ? "0" : "") +
          date.getHours()}:${(date.getMinutes() < 10 ? "0" : "") +
          date.getMinutes()} hs`;
        timeConverted = tConv24(time);
        timeStart = data.money.start_time;
        timeStop = timeConverted;

        timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
        timeDiffDecimal = timeDiff.diffInDecimal || 0;
        timeDiffFormatted = timeDiff.diffFormatted || "00:00";

        allCost = recalculateAllCosts(
          data.money.move_cost.cost_type,
          timeStop,
          data.money.move_cost.breaks,
          data.money.move_cost.travel,
          timeDiffDecimal,
          data.when.details.estimation_time,
          data.money.move_cost.minimum_time,
          data.money.move_cost.hourly_rate,

          data.move.discount_selected,
          data.money.discount.amount,
          data.money.discount.discount_type,

          data.move.discount2_selected,
          data.money.discount.amount2,
          data.money.discount.discount_type2,

          data.move.discount3_selected,
          data.money.discount.amount3,
          data.money.discount.discount_type3,

          data.move.fuel_cost_selected,
          data.money.fuel.amount,
          data.money.fuel.fuel_type,
          data.money.fuel.kilometers,

          data.move.insurance_selected,
          data.money.insurance.insurance_type,
          data.money.insurance.amount,
          data.money.insurance.valuation,

          data.move.packing_selected,
          data.money.packing_supplies.total_packing,

          data.move.other_cost_selected,
          data.money.other_cost.other_cost,

          data.move.surchage_selected,
          data.money.surcharge.surcharge,

          data.move.ferries_selected,
          data.money.ferries.amount,

          data.move.settlement_selected,
          data.money.settlement.amount,

          data.move.tip_selected,
          data.money.tip.tip_cost,

          data.money.desposit,
          data.money.payment,

          data.province_taxes,
          data.move.pst_checked,
          data.move.gst_hst_checked,
          data.where.location_to
        );

        this.props.setCostHourlyStopAction(
          data.move.id,
          data.money.move_cost.id,
          allCost.newMoveCost,
          allCost.newDiscount1Cost,
          allCost.newDiscount2Cost,
          allCost.newDiscount3Cost,
          allCost.newFuelCost,
          allCost.newInsuranceCost,
          allCost.newTotalCost,
          allCost.hstTax,
          allCost.pstTax,
          allCost.newBalanceDue,
          timeStop,
          timeDiffFormatted
        );
        break;
      case "sendInvoice":
        // Set paynow to true
        this.props.setSendInvoiceStage(data.move.id, true);
        break;
      case "complete":
        const totalCost = parseFloat(data.move.total_cost || 0);
        const deposit = parseFloat(data.money.desposit || 0);
        const paymentAmount = parseFloat(this.state.paymentAmount || 0);
        balanceDue = round(parseFloat(totalCost - deposit - paymentAmount), 2);
        this.props.updatePaymentAmount(
          data.move.id,
          data.money.move_cost.id,
          paymentAmount,
          balanceDue,
          this.state.receiverSelected,
          this.state.paymentTypeSelected
        );
        if (balanceDue <= 0) {
          this.props.setCompleteStage(data.move.id);
        }
        break;
      default:
    }
  };

  renderBadge(item, importance) {
    if (importance === "text_danger") {
      return (
        <Badge style={[styles.badgeContainer, { backgroundColor: "#ea4335" }]}>
          <Text style={styles.badgeText}>{item}</Text>
        </Badge>
      );
    }
    if (importance === "text_warning") {
      return (
        <Badge style={[styles.badgeContainer, { backgroundColor: "#fbbc05" }]}>
          <Text style={styles.badgeText}>{item}</Text>
        </Badge>
      );
    }
    if (importance === "text_success") {
      return (
        <Badge success style={styles.badgeContainer}>
          <Text style={styles.badgeText}>{item}</Text>
        </Badge>
      );
    } else {
      return (
        <Badge style={[styles.badgeContainer, { backgroundColor: "#cecece" }]}>
          <Text style={[styles.badgeText, { color: "black" }]}>{item}</Text>
        </Badge>
      );
    }
  }

  renderAlerts = (item, importance) => {
    if (item != "") {
      return this.renderBadge(item, importance);
    }
  };

  // alert Cancel click event
  onPressCancel = action => {
    switch (action) {
      case "confirm":
        this.setState({ isConfirm: false });
        break;
      case "start":
        this.setState({ isStartmove: false });
        break;
      default:
    }
  };

  renderCompleteMoveModal = () => (
    <View style={{ flex: 1, padding: 24 }}>
      <Text style={styles.modalTitle}>Payment</Text>
      <ScrollView
        style={{
          flexDirection: "column",
          marginTop: 10
        }}
      >
        <Text style={styles.title}>Total Cost</Text>
        {this.state.data &&
          this.state.data.move &&
          this.state.data.move.total_cost && (
            <Text style={styles.text}>
              {`$ ${round(
                parseFloat(this.state.data.move.total_cost || 0),
                2
              )}`}
            </Text>
          )}

        <Text style={styles.title}>Deposit</Text>
        {this.state.data &&
          this.state.data.move &&
          this.state.data.move.balance_due && (
            <Text style={styles.text}>
              {`$${round(parseFloat(this.state.data.money.desposit || 0), 2)}`}
            </Text>
          )}

        <Text style={styles.title}>Payment Received</Text>
        {this.state.data && this.state.data.money && this.state.data.money && (
          <Item regular>
            <Input
              placeholder="Enter payment"
              style={styles.textInput}
              defaultValue={round(
                parseFloat(this.state.data.money.payment || 0),
                2
              )}
              placeholderTextColor="gray"
              onChangeText={text => this.setState({ paymentAmount: text })}
            />
          </Item>
        )}

        {/* Gray line */}
        <View style={styles.grayLine} />
        <View style={styles.grayLine} />

        <Text style={styles.title}>Balance Due</Text>
        {this.state.data &&
          this.state.data.move &&
          this.state.data.move.balance_due && (
            <Text style={styles.text}>
              {`$ ${round(
                parseFloat(this.state.data.move.total_cost || 0) -
                  parseFloat(this.state.data.money.desposit || 0) -
                  parseFloat(this.state.paymentAmount || 0),
                2
              )}`}
            </Text>
          )}

        <Text style={styles.title}>Received By</Text>
        <ListItem onPress={() => this.setState({ receiverSelected: "Truck" })}>
          <Left>
            <Text>Truck</Text>
          </Left>
          <Right>
            <TouchableOpacity
              style={styles.circle} // we set our value state to key
            >
              {this.state.receiverSelected === "Truck" && (
                <View style={styles.checkedCircle} />
              )}
            </TouchableOpacity>
          </Right>
        </ListItem>
        <ListItem
          onPress={() => this.setState({ receiverSelected: "Company" })}
        >
          <Left>
            <Text>Company</Text>
          </Left>
          <Right>
            <TouchableOpacity
              style={styles.circle} // we set our value state to key
            >
              {this.state.receiverSelected === "Company" && (
                <View style={styles.checkedCircle} />
              )}
            </TouchableOpacity>
          </Right>
        </ListItem>

        <Text style={styles.title}>Payment Type</Text>
        <ListItem
          onPress={() => this.setState({ paymentTypeSelected: "Cash" })}
        >
          <Left>
            <Text>Cash</Text>
          </Left>
          <Right>
            <TouchableOpacity
              style={styles.circle} // we set our value state to key
            >
              {this.state.paymentTypeSelected === "Cash" && (
                <View style={styles.checkedCircle} />
              )}
            </TouchableOpacity>
          </Right>
        </ListItem>
        <ListItem
          onPress={() => this.setState({ paymentTypeSelected: "Online" })}
        >
          <Left>
            <Text>Online</Text>
          </Left>
          <Right>
            <TouchableOpacity
              style={styles.circle} // we set our value state to key
            >
              {this.state.paymentTypeSelected === "Online" && (
                <View style={styles.checkedCircle} />
              )}
            </TouchableOpacity>
          </Right>
        </ListItem>
        <ListItem
          onPress={() => this.setState({ paymentTypeSelected: "Debit" })}
        >
          <Left>
            <Text>Debit</Text>
          </Left>
          <Right>
            <TouchableOpacity
              style={styles.circle} // we set our value state to key
            >
              {this.state.paymentTypeSelected === "Debit" && (
                <View style={styles.checkedCircle} />
              )}
            </TouchableOpacity>
          </Right>
        </ListItem>
        <ListItem
          onPress={() => this.setState({ paymentTypeSelected: "Interac" })}
        >
          <Left>
            <Text>Interac</Text>
          </Left>
          <Right>
            <TouchableOpacity
              style={styles.circle} // we set our value state to key
            >
              {this.state.paymentTypeSelected === "Interac" && (
                <View style={styles.checkedCircle} />
              )}
            </TouchableOpacity>
          </Right>
        </ListItem>
      </ScrollView>

      {!this.props.isFetching && this.state.data && this.state.data.move && (
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            padding: 8,
            left: 0,
            right: 0,
            bottom: 0,
            marginBottom: 16
          }}
        >
          <Button
            style={[styles.modalBtn, styles.modalBtnSecondary]}
            onPress={this.toggleCompleteModal.bind(this)}
          >
            <Text style={{ fontSize: 14, color: "#444" }}>Cancel</Text>
          </Button>
          <Button
            // style={{ height: 40, width: 150, justifyContent: 'center' }}
            style={
              !this.state.paymentTypeSelected || !this.state.receiverSelected
                ? styles.modalBtnDisabled
                : styles.modalBtn
            }
            disabled={
              !this.state.paymentTypeSelected || !this.state.receiverSelected
            }
            onPress={this.acceptCompleteModal.bind(this)}
          >
            <Text
              style={
                !this.state.paymentTypeSelected || !this.state.receiverSelected
                  ? styles.modalBtnTextDisabled
                  : styles.modalBtnText
              }
            >
              Accept
            </Text>
          </Button>
        </View>
      )}
    </View>
  );

  render = () => {
    const { getMoveDetails, updateCostsSelected } = this.props;
    const { data, alert, actionColor, actionIcon, actionName } = this.state;
    const isComplete = !!(data && data.stage === "Complete");

    return (
      <Root>
        <KeyboardAvoidingView
          behavior="padding"
          style={styles.container}
          keyboardVerticalOffset={80}
        >
          <Container>
            <Content
              padder
              refreshControl={
                <RefreshControl
                  refreshing={this.props.move.isFetching}
                  onRefresh={() => getMoveDetails(data.move.id)}
                />
              }
            >
              {alert ? (
                <Text style={styles.cardConfirmationText}>
                  <FontAwesome
                    name="exclamation-triangle"
                    size={12}
                    color="#e74c3c"
                  />
                  {alert}
                </Text>
              ) : null}

              {data && data.who ? (
                <ExpandableCard
                  title="Who"
                  icon="user"
                  info={
                    data.who.name != "" &&
                    data.permissions.can_view_customer_contact
                      ? data.who.name
                      : ""
                  }
                  move={data.move}
                >
                  <WhoSection who={data.who} permissions={data.permissions} />
                  {this.renderAlerts(
                    data.who.move_type_alert,
                    data.who.move_type_alert_importance
                  )}
                  {this.renderAlerts(
                    data.who.move_source_alert,
                    data.who.move_source_alert_importance
                  )}
                </ExpandableCard>
              ) : null}

              {data.what ? (
                <ExpandableCard
                  title="What"
                  icon="suitcase"
                  info={
                    (data.what.cargo_type != "" ? data.what.cargo_type : "") +
                    (data.what.descriptor != ""
                      ? ` | ${data.what.descriptor}`
                      : "")
                  }
                  move={data.move}
                >
                  <WhatSection what={data.what} />
                  {this.renderAlerts(
                    data.what.cargo_alert_id,
                    data.what.cargo_alert_importance
                  )}
                </ExpandableCard>
              ) : null}

              {data.where ? (
                <ExpandableCard
                  title="Where"
                  icon="location-arrow"
                  info={
                    (data.where.location_from.length > 0 &&
                    data.where.location_from[0].locale != ""
                      ? data.where.location_from[0].locale
                      : "") +
                    (data.where.location_to.length > 0 &&
                    data.where.location_to[0].locale != ""
                      ? ` | ${data.where.location_to[0].locale}`
                      : "")
                  }
                  move={data.move}
                >
                  <WhereSection
                    where={data.where}
                    permissions={data.permissions}
                  />
                  {data.where.location_from.map(where =>
                    this.renderAlerts(
                      where.access_alert_id,
                      where.access_alert_importance
                    )
                  )}
                  {data.where.location_to.map(where =>
                    this.renderAlerts(
                      where.access_alert_id,
                      where.access_alert_importance
                    )
                  )}
                </ExpandableCard>
              ) : null}

              {data.when ? (
                <ExpandableCard
                  title="When"
                  icon="clock-o"
                  info={
                    data.money.move_cost.minimum_time != ""
                      ? `Est: ${data.money.move_cost.minimum_time}`
                      : ""
                  }
                  move={data.move}
                >
                  <WhenSection when={data.when} />
                  {this.renderAlerts(
                    data.when.details.time_alert_id,
                    data.when.details.time_alert_importance
                  )}
                </ExpandableCard>
              ) : null}

              {data.how ? (
                <ExpandableCard
                  title="How"
                  icon="truck"
                  info={
                    (data.how.truck.truck.description != ""
                      ? data.how.truck.truck.description
                      : "") +
                    (data.how.truck.user
                      ? ` | ${data.how.truck.user.name}`
                      : "")
                  }
                  move={data.move}
                >
                  <HowSection how={data.how} />
                  {this.renderAlerts(
                    data.how.truck.equipment_alert_id,
                    data.how.equipment_alert_importance
                  )}
                </ExpandableCard>
              ) : null}

              {data.money && data.permissions.can_view_money ? (
                <ExpandableCard
                  title="Money"
                  icon="dollar"
                  info={`Balance Due: $${round(
                    parseFloat(data.move.balance_due || 0),
                    2
                  )}`}
                  move={data.move}
                >
                  <MoneySection
                    money={data.money}
                    move={data.move}
                    when={data.when}
                    where={data.where}
                    permissions={data.permissions}
                    provinceTaxes={data.province_taxes}
                    payment={data.payment}
                    actionName={actionName}
                    isComplete={isComplete}
                    handleActionButton={this.handleActionButton.bind(this)}
                    onChangeTextHandler={this.onChangeTextHandler.bind(this)}
                    updateCostsSelected={updateCostsSelected}
                  />
                </ExpandableCard>
              ) : null}

              {/* Empty space to prevent overlap FAB button with the last card */}
              <View style={{ height: 100 }} />
              <Spinner
                visible={this.props.move.updating}
                textContent="Updating costs..."
                textStyle={styles.spinnerTextStyle}
              />
              {!this.props.move.isFetching && (
                <Modal
                  isVisible={this.state.isCompleteMoveModal}
                  style={styles.modal}
                  onBackButtonPress={() => this.toggleCompleteModal()}
                  propagateSwipe
                >
                  {this.renderCompleteMoveModal()}
                </Modal>
              )}
            </Content>
          </Container>
          {!this.props.move.isFetching &&
          data.permissions &&
          data.permissions.can_edit_my_moves &&
          (actionName === "start" || actionName === "stop") ? (
            <FabTimePicker
              type={actionName}
              backgroundColor={actionColor}
              icon={actionIcon}
              handleActionButton={this.handleActionButton.bind(this)}
            />
          ) : null}

          {!this.props.move.isFetching &&
          !isComplete &&
          (actionName === "confirm" ||
            (data.permissions &&
              data.permissions.can_edit_my_moves &&
              data.sub_stage !== "Payment" &&
              data.sub_stage !== "Post" &&
              actionName !== "start" &&
              actionName !== "stop")) ? (
            <View>
              <Fab
                active={false}
                direction="up"
                containerStyle={{}}
                style={{ backgroundColor: actionColor }}
                position="bottomRight"
                onPress={this.handleActionButton.bind(this, actionName)}
              >
                <FontAwesome name={actionIcon} />
              </Fab>
            </View>
          ) : null}
        </KeyboardAvoidingView>
      </Root>
    );
  };
}

var styles = StyleSheet.create({
  grayLine: {
    borderBottomColor: "#ccc",
    borderBottomWidth: 1,
    marginTop: 5,
    marginBottom: 5
  },
  modifiedRadio: {},
  noBottomMargin: {
    marginBottom: 0
  },
  modalBtnTextDisabled: {
    color: "#ddd",
    fontSize: 14
  },
  modalBtnText: {
    fontSize: 14
  },
  modalBtn: {
    height: 48,
    width: 128,
    justifyContent: "center",
    borderRadius: 200,
    marginLeft: 16,
    marginRight: 16,
    backgroundColor: "#4285f4",
    elevation: 0
  },
  modalBtnDisabled: {
    height: 48,
    width: 128,
    justifyContent: "center",
    borderRadius: 200,
    marginLeft: 16,
    marginRight: 16,
    backgroundColor: "#f8f8f8",
    elevation: 0
  },
  modalBtnSecondary: {
    backgroundColor: "#eeeeee"
  },
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 0,
    marginTop: -8
  },
  modal: {
    backgroundColor: "white",
    alignSelf: "center",
    flex: 1,
    width: 344,
    borderRadius: 8
  },
  row: {
    // flex: 1,
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 40,
    borderRadius: 8,
    marginLeft: 8,
    marginRight: 8
  },
  cell: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "flex-start"
  },
  cardConfirmationText: {
    fontFamily: "roboto-bold",
    fontSize: 12,
    color: "#7a7a7a",
    fontWeight: "bold",
    marginTop: 8,
    alignSelf: "center"
  },
  rowContainer: {
    flexDirection: "column",
    justifyContent: "flex-start",
    paddingLeft: 16,
    paddingRight: 16
  },
  badgeContainer: {
    marginLeft: 8,
    justifyContent: "center",
    alignItems: "center",
    height: 24
  },
  badgeText: { fontSize: 10 },
  label: {
    fontSize: 14,
    fontWeight: "100",
    color: "#7a7a7a"
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    alignSelf: "flex-start",
    marginTop: 8,
    marginBottom: 8,
    color: "#444"
  },
  title: {
    fontWeight: "bold",
    color: "#444",
    fontSize: 16,
    marginTop: 32,
    marginBottom: 8
  },
  value: {
    fontSize: 14,
    marginRight: 5,
    marginTop: 1
  },
  divider: {
    marginBottom: 5
  },
  summaryContent: {
    flexDirection: "row",
    alignItems: "center"
  },
  buttonGroup: {
    flex: 1,
    position: "absolute",
    bottom: 0,
    right: 0,
    left: 0,
    padding: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#21416e"
  },
  smallButton: {
    backgroundColor: "#7cbcff",
    borderRadius: 4,
    padding: 12,
    elevation: 4, // Android Shadow
    shadowOpacity: 0.3, // IOS Shadow
    shadowRadius: 3,
    shadowOffset: {
      height: 0,
      width: 0
    }
  },
  smallButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "500"
  },
  textInput: {
    color: "#50514c",
    backgroundColor: "white",
    fontSize: 16,
    fontWeight: "300",
    flex: 1,
    paddingLeft: 10
  },
  textContainer: {
    color: "white",
    backgroundColor: "red"
  },
  slideView: {
    backgroundColor: "white",
    opacity: 0,
    position: "absolute",
    flexDirection: "row"
  },
  slideBox: {
    flexDirection: "row",
    flexWrap: "wrap"
  },
  slideText: {
    backgroundColor: "#f3f3f3",
    borderRadius: 4,
    padding: 4,
    margin: 2,
    color: "#404040"
  },
  goButton: {
    height: 20
  },
  box: {
    flexDirection: "column",
    flex: 1
  },
  sectionBody: {
    flexDirection: "row"
  },
  sectionHeading: {
    padding: 3,
    backgroundColor: "#e9e9e9",
    borderRadius: 4
  },
  heading: {
    fontSize: 12
  },
  sectionFieldBox: {
    flex: 4,
    flexDirection: "column"
  },
  sectionFieldRow: {
    flexDirection: "row"
  },
  sectionRow: {
    flexDirection: "column",
    marginVertical: 3
  },
  total: {
    flexDirection: "column"
  },
  totalText: {
    fontSize: 10
  },
  sectionTotal: {
    flex: 1,
    marginLeft: 5,
    borderLeftWidth: 1,
    borderLeftColor: "#d0d0d0",
    borderStyle: "dashed",
    justifyContent: "center",
    alignItems: "center"
  },
  totalVal: {
    borderBottomWidth: 1
  },
  wrapVal: {
    borderBottomWidth: 1,
    padding: 1
  },
  actionButton: {
    flex: 1,
    position: "absolute",
    bottom: 0,
    right: 0,
    padding: 0,
    height: 45,
    flexDirection: "row"
  },
  confirmButton: {
    width: Dimensions.get("window").width,
    height: 45,
    borderColor: "transparent",
    borderWidth: 0
  },
  confirmName: {
    fontSize: 12,
    color: "#ffffff",
    marginLeft: -7
  },
  startmoveButton: {
    width: Dimensions.get("window").width,
    height: 45,
    borderColor: "transparent",
    borderWidth: 0,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center"
  },
  timerView: {
    width: Dimensions.get("window").width * 0.4,
    height: 45,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row"
  },
  pauseORresumeButton: {
    width: Dimensions.get("window").width * 0.3,
    height: 45,
    borderColor: "transparent",
    borderWidth: 0,
    justifyContent: "center",
    borderRadius: 0,
    flexDirection: "column"
  },
  stopButton: {
    width: Dimensions.get("window").width * 0.3,
    height: 45,
    borderColor: "transparent",
    borderWidth: 0,
    justifyContent: "center",
    borderRadius: 0,
    flexDirection: "column"
  },
  completeButton: {
    backgroundColor: "#4285f4",
    width: Dimensions.get("window").width,
    height: 45,
    borderColor: "transparent",
    borderWidth: 0
  },
  dollarIcon: {
    flexDirection: "row"
  },
  spinnerTextStyle: {
    color: "#FFF"
  },
  circle: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    alignItems: "center",
    justifyContent: "center"
  },
  checkedCircle: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#4285f4"
  }
});


/**
  * this was as a title but it is wrong to review
  *  ${navigation.getParam("clientName")}
  * ·
  * ${getFormattedDate( navigation.getParam("moveTime"))}
  */
MoveDetailScreen.navigationOptions = ({ navigation }) => ({
  title: ` · Test `,
  headerTintColor: "#fff",
  headerStyle: {
    backgroundColor: navigation.getParam("color")
  },
  headerRight: (
    <View>
      <Button
        transparent
        onPress={() =>
          navigation.state.params.getMoveDetails(navigation.getParam("id"))
        }
      >
        <Icon name="ios-refresh" style={{ color: "white", fontSize: 20 }} />
      </Button>
    </View>
  )
});
