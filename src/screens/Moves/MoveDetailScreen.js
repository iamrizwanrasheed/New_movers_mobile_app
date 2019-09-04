import React from "react";
import { Ionicons, FontAwesome } from "@expo/vector-icons";
import { getTimeDiff, tConv24 } from "../../utils/helperFunction";
import {
    calculateTaxes,
    calculateTotalCost
} from "../../utils/screens/Moves/MoveDetailHelper";
import { getFormattedDate } from "../../utils/helperFunction";
import {
    StyleSheet,
    ScrollView,
    Dimensions,
    KeyboardAvoidingView,
    ActivityIndicator,
    AsyncStorage,
} from "react-native";
import {
    Text,
    View,
    Fab,
    Container,
    Badge,
    Button,
    Input,
    Item,
    ListItem,
    Left,
    Right,
    Radio
} from "native-base";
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
import Spinner from "react-native-loading-spinner-overlay";
import Modal from "react-native-modal";

export default class MoveDetailScreen extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            alert: null,
            isComplete: false,
            isInvoiceModal: false,
            paymentTypeModal: false,
            payNow: false,
            reviewRequest: false,
            totalTaxes: 0,
            totalCost: 0,
            balanceDue: 0,
            receiverSelected: null,
            paymentTypeSelected: null,
            paymentAmount: 0
        };
        //Timeout to wait N seconds after each onChangeText to submit to API
        this.timeout = 0;
    }

    async componentDidMount() {
        const moveRecordId = this.props.navigation.getParam("id");
        this.props.getMoveDetails(moveRecordId);
        try {
            let permissions = await AsyncStorage.getItem('permissions')
            permissions = JSON.parse(permissions).map((permission) => permission.key)
            this.setState({ permissions })
        } catch (error) {
            alert(error)
        }
    }

    componentWillReceiveProps(nextProps) {
        console.log("NEX PROPS", nextProps)
        if (
            !nextProps.move.isFetching &&
            nextProps.move.data != this.props.move.data
        ) {
            console.log("NEX PROPS --> ", nextProps)
            let totalCost = calculateTotalCost(
                nextProps.move.data.money,
                nextProps.move.data.move
            );
            let totalTip = nextProps.move && nextProps.move.data && nextProps.move.data.money && nextProps.move.data.money.tip && nextProps.move.data.money.tip.amount || 0
            let totalTaxes = calculateTaxes(
                nextProps.move.data.province_taxes,
                nextProps.move.data.where,
                nextProps.move.data.move,
                nextProps.move.data.money.packing_supplies.total_packing || 0,
                totalCost - totalTip
            )['taxCost'];
            let totalCostWithTaxes = parseFloat(
                totalCost + (totalTaxes != "" ? totalTaxes : 0)
            );
            let balanceDue =
                totalCostWithTaxes -
                parseFloat(
                    nextProps.move.data.move.payment &&
                    nextProps.move.data.move.payment != "" ?
                    nextProps.move.data.move.payment :
                    0
                ) -
                parseFloat(
                    nextProps.move.data.move.deposit &&
                    nextProps.move.data.move.deposit != "" ?
                    nextProps.move.data.move.deposit :
                    0
                );
            this.setState({
                totalTaxes: totalTaxes.toFixed(2),
                totalCost: totalCostWithTaxes.toFixed(2),
                balanceDue: balanceDue.toFixed(2)
            });
            // this.props.updateTaxes(totalTaxes);
            let message;
            const { stage, sub_stage, color } = nextProps.move.data;
            const {
                invoice_accepted,
                invoice_sent,
                received
            } = nextProps.move.data.move;
            this.props.navigation.setParams({
                color: color
            });

            //Show Unconfirmed by message if "unconfirmed" property has values
            if (
                nextProps.move.data.unconfirmed &&
                nextProps.move.data.unconfirmed != ""
            ) {
                message = " Unconfirmed by " + nextProps.move.data.unconfirmed;
            }

            //Conditions checking stage, substage, received, invoice sent and invoice accepted
            if ((stage === "Book" || stage == null) && sub_stage == "Start") {
                // Move is Booked and is Started, extra check stage == null because some exceptions
                this.setState({
                    actionColor: "#ea4335",
                    actionName: "stop",
                    actionIcon: "stop"
                });
            } else if ((stage === "Book" || stage == null) && sub_stage == "Stop") {
                // // Move is Booked and is Stoped, extra check stage == null because some exceptions
                // let isInvoiceSent = invoice_sent
                //   ? " Invoice has not been accepted"
                //   : null;
                // let isInvoiceAccepted = invoice_accepted ? " Invoice accepted" : "";

                // // If Invoice accepted, show Invoice accepted message before Payment required
                // if (invoice_accepted) {
                //   message = message ? message + ", " : null;
                //   message = (message || "") + isInvoiceAccepted + ", Payment required";
                //   // REVIEW CONDITIONS
                // } else if (invoice_sent) {
                //   message = message ? message + ", " : null;
                //   message = (message || "") + isInvoiceSent + ", Payment required";
                // }

                this.setState({
                    actionColor: "#b8cc00",
                    actionName: "sendInvoice",
                    actionIcon: "money"
                });
            } else if ((stage === "Book" || stage == null) && !received && sub_stage != 'Invoice') {
                // Move is Booked and need Confirm
                this.setState({
                    actionColor: "#34a853",
                    actionName: "confirm",
                    actionIcon: "check"
                });
            } else if ((stage === "Book" || stage == null) && received && sub_stage != 'Invoice') {
                // Move is Booked and is confirmed
                this.setState({
                    actionColor: "#34a853",
                    actionName: "start",
                    actionIcon: "play"
                });
            } else if (sub_stage === "Invoice") {
                this.setState({
                    actionColor: "#1e88e5",
                    actionName: "submit",
                    actionIcon: "share"
                });
            } else if (stage === "Complete") {
                // move is Completed
                this.setState({ isComplete: true });
            } else {
                console.log(
                    "conditions not match! stilll remain to check substage payment and post"
                );
            }

            // Check for substage Payment and Post and overwrite all message built with the following
            if (sub_stage == "Payment") {
                message = "Unposted";
            }
            if (sub_stage === "Post") {
                message = "";
            }
            this.setState({
                alert: message
            });
        }
    }

    toggleCompleteModal() {
        this.setState({ isCompleteMoveModal: !this.state.isCompleteMoveModal })
    }

    acceptCompleteModal() {
        // console.log("THIS STATE, accept ocmplete", this.state)
        this.onPressOk("complete");
        this.toggleCompleteModal();
    }

    /**
     * Handle start, stop, break complete and confirm buttons
     * @param {*} actionName (start, stop, break, submit, confirm)
     * @param {*} time (hh:mm:ss format)
     */
    handleActionButton(actionName, time) {
        let alertTitle;
        let alertContent;
        switch (actionName) {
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
            case 'sendInvoice':
                alertTitle = "Send Invoice";
                alertContent = "Pay now mail will be sent to customer";
                this.moveHandleClick(time, "sendInvoice", alertTitle, alertContent);
                break;
            case "submit":
                console.log("SUBMTI PRESSED");
                this.toggleCompleteModal();
                // this.completeHandleClick();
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
                () => this.onPressCancel(type),
                title,
                content
            );
        }, 1000)
    };

    /**
     * Show confirm dialog for each action buttons
     */
    confirmHandleClick = () => {
        const alertTitle = "Confirm this move?";
        const alertContent = "This will confirm that you have received this move.";
        showAlert(
            () => this.onPressOk("confirm"),
            this.onPressCancel("confirm"),
            alertTitle,
            alertContent
        );
    };

    /**
     * Show complete handle click
     */
    completeHandleClick = () => {
        const { balanceDue } = this.state;
        console.log("inside complete handle click", balanceDue);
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
        let totalTip = this.props.move && this.props.move.data && this.props.move.data.money && this.props.move.data.money.tip && this.props.move.data.money.tip.amount || 0
        /** Packing */
        if (type == "packing_description") {
            let fieldsToUpdate = [{
                fieldId: `packing[${
            this.props.move.data.money.move_cost.id
            }][packing_details]`,
                value: value
            }];
            if (this.timeout) clearTimeout(this.timeout);
            this.timeout = setTimeout(() => {
                this.props.updateCharges(this.props.move.data.move.id, fieldsToUpdate);
            }, 1000);
        }

        if (type == "packing_amount") {
            value = value.replace("$", "");
            value = value ? value : 0;
            //let newTotalCost = parseFloat(this.props.move.data.move.total_cost) - parseFloat(this.props.move.data.money.packing_supplies.total_packing) + parseFloat(value)
            newTotalCost = parseFloat(this.props.move.data.move.total_cost) - parseFloat(this.props.move.data.move.gst_hst) - parseFloat(this.props.move.data.move.pst)
            newTotalCost = newTotalCost - parseFloat(this.props.move.data.money.packing_supplies.total_packing) + parseFloat(value)
            var { taxCost, pstTax, hstTax } = calculateTaxes(
                this.props.move.data.province_taxes,
                this.props.move.data.where,
                this.props.move.data.move,
                parseFloat(value) || 0,
                newTotalCost - totalTip
            )
            totalCostWithTaxes = newTotalCost + taxCost
            newBalanceDue = parseFloat(this.props.move.data.move.balance_due) - parseFloat(this.props.move.data.move.total_cost) + parseFloat(totalCostWithTaxes)
            let fieldsToUpdate = [{
                    fieldId: `cost_hourly[${this.props.move.data.money.move_cost.id}][start]`,
                    value: this.props.move.data.money.start_time,
                },
                {
                    fieldId: `cost_hourly[${this.props.move.data.money.move_cost.id}][stop]`,
                    value: this.props.move.data.money.stop_time,
                },
                {
                    fieldId: `cost_hourly[${this.props.move.data.money.move_cost.id}][breaks]`,
                    value: this.props.move.data.money.move_cost.breaks,
                },
                {
                    fieldId: `packing[${this.props.move.data.money.move_cost.id}][other]`,
                    value: value
                },
                {
                    fieldId: `packing[${
            this.props.move.data.money.move_cost.id
            }][total_packing]`,
                    value: value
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
            console.log("FIELDS TO UPDATE", fieldsToUpdate)
            if (this.timeout) clearTimeout(this.timeout);
            this.timeout = setTimeout(() => {
                this.props.updatePackingAmount(
                    this.props.move.data.move.id,
                    fieldsToUpdate,
                    value,
                    totalCostWithTaxes,
                    newBalanceDue,
                    pstTax,
                    hstTax
                );
            }, 1000);
        }

        /** Other Cost */
        if (type == "other_cost_description") {
            let fieldsToUpdate = [{
                fieldId: `other_cost[${
            this.props.move.data.money.move_cost.id
            }][description]`,
                value: value
            }];

            if (this.timeout) clearTimeout(this.timeout);
            // Update charges with mounted fieldsToUpdate Form
            // setTimeout required to fix iOS issue
            this.timeout = setTimeout(() => {
                this.props.updateCharges(this.props.move.data.move.id, fieldsToUpdate);
            }, 1000);
        }

        if (type == "other_cost_amount") {
            value = value.replace("$", "");
            value = value ? value : 0;
            newTotalCost = parseFloat(this.props.move.data.move.total_cost) - parseFloat(this.props.move.data.move.gst_hst) - parseFloat(this.props.move.data.move.pst)
            console.log("NEW TOTAL COST without taxes", newTotalCost)
            newTotalCost = newTotalCost - parseFloat(this.props.move.data.money.other_cost.other_cost || 0) + parseFloat(value)
            console.log("NEW TOTAL COST", newTotalCost)
            var { taxCost, pstTax, hstTax } = calculateTaxes(
                this.props.move.data.province_taxes,
                this.props.move.data.where,
                this.props.move.data.move,
                this.props.move.data.money.packing_supplies.total_packing || 0,
                newTotalCost - totalTip,
            )
            console.log("Tax cost:", taxCost)
            console.log("PstTaxe:", pstTax)
            console.log("hstTax:", hstTax)
            totalCostWithTaxes = newTotalCost + taxCost
            console.log("Total cost with taxes", totalCostWithTaxes)
            newBalanceDue = parseFloat(this.props.move.data.move.balance_due) - parseFloat(this.props.move.data.move.total_cost) + parseFloat(totalCostWithTaxes)

            let fieldsToUpdate = [{
                    fieldId: `cost_hourly[${this.props.move.data.money.move_cost.id}][start]`,
                    value: this.props.move.data.money.start_time,
                },
                {
                    fieldId: `cost_hourly[${this.props.move.data.money.move_cost.id}][stop]`,
                    value: this.props.move.data.money.stop_time,
                },
                {
                    fieldId: `cost_hourly[${this.props.move.data.money.move_cost.id}][breaks]`,
                    value: this.props.move.data.money.move_cost.breaks,
                },
                {
                    fieldId: `other_cost[${
            this.props.move.data.money.move_cost.id
            }][other_cost]`,
                    value: value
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

            if (this.timeout) clearTimeout(this.timeout);
            this.timeout = setTimeout(() => {
                this.props.updateOtherCostAmount(
                    this.props.move.data.move.id,
                    fieldsToUpdate,
                    value,
                    totalCostWithTaxes,
                    newBalanceDue,
                    pstTax,
                    hstTax
                );
            }, 1000);
        }

        /** Surcharge */
        if (type == "surcharge_description") {
            let fieldsToUpdate = [{
                fieldId: `surcharge[${
            this.props.move.data.money.move_cost.id
            }][description]`,
                value: value
            }];
            if (this.timeout) clearTimeout(this.timeout);
            this.timeout = setTimeout(() => {
                this.props.updateCharges(this.props.move.data.move.id, fieldsToUpdate);
            }, 1000);
        }

        if (type == "surcharge_amount") {
            value = value.replace("$", "");
            value = value ? value : 0;

            newTotalCost = parseFloat(this.props.move.data.move.total_cost) - parseFloat(this.props.move.data.move.gst_hst) - parseFloat(this.props.move.data.move.pst)
            console.log("NEW TOTAL COST without taxes", newTotalCost)
            newTotalCost = newTotalCost - parseFloat(this.props.move.data.money.surcharge.surcharge || 0) + parseFloat(value)
            console.log("NEW TOTAL COST", newTotalCost)
            var { taxCost, pstTax, hstTax } = calculateTaxes(
                this.props.move.data.province_taxes,
                this.props.move.data.where,
                this.props.move.data.move,
                this.props.move.data.money.packing_supplies.total_packing || 0,
                newTotalCost - totalTip,
            )
            console.log("Tax cost:", taxCost)
            console.log("PstTaxe:", pstTax)
            console.log("hstTax:", hstTax)
            totalCostWithTaxes = newTotalCost + taxCost
            console.log("Total cost with taxes", totalCostWithTaxes)
            newBalanceDue = parseFloat(this.props.move.data.move.balance_due) - parseFloat(this.props.move.data.move.total_cost) + parseFloat(totalCostWithTaxes)

            let fieldsToUpdate = [{
                    fieldId: `cost_hourly[${this.props.move.data.money.move_cost.id}][start]`,
                    value: this.props.move.data.money.start_time,
                },
                {
                    fieldId: `cost_hourly[${this.props.move.data.money.move_cost.id}][stop]`,
                    value: this.props.move.data.money.stop_time,
                },
                {
                    fieldId: `cost_hourly[${this.props.move.data.money.move_cost.id}][breaks]`,
                    value: this.props.move.data.money.move_cost.breaks,
                },
                {
                    fieldId: `surcharge[${
            this.props.move.data.money.move_cost.id
            }][surcharge]`,
                    value: value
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

            if (this.timeout) clearTimeout(this.timeout);
            this.timeout = setTimeout(() => {
                this.props.updateSurchargeCostAmount(
                    this.props.move.data.move.id,
                    fieldsToUpdate,
                    value,
                    totalCostWithTaxes,
                    newBalanceDue,
                    pstTax,
                    hstTax
                );
            }, 1000);
        }

        /** Fuel */
        // TODO
        if (type == "fuel_kilometers") {
            value = value.replace("km", "");
            value = value ? value : 0;

            let newFuelcost = parseFloat(this.props.move.data.money.fuel.fuel_cost);

            //Fuel cost recalculation only when the type is $/Km
            if (this.props.move.data.money.fuel.fuel_type === "$/Km") {
                newFuelcost =
                    parseFloat(value) * this.props.move.data.money.fuel.amount;
            }

            newTotalCost = parseFloat(this.props.move.data.move.total_cost) - parseFloat(this.props.move.data.move.gst_hst) - parseFloat(this.props.move.data.move.pst)
            console.log("NEW TOTAL COST without taxes", newTotalCost)
            newTotalCost = newTotalCost - parseFloat(this.props.move.data.money.fuel.fuel_cost || 0) + parseFloat(newFuelcost)
            console.log("NEW TOTAL COST", newTotalCost)
            var { taxCost, pstTax, hstTax } = calculateTaxes(
                this.props.move.data.province_taxes,
                this.props.move.data.where,
                this.props.move.data.move,
                this.props.move.data.money.packing_supplies.total_packing || 0,
                newTotalCost - totalTip,
            )
            console.log("Tax cost:", taxCost)
            console.log("PstTaxe:", pstTax)
            console.log("hstTax:", hstTax)
            totalCostWithTaxes = newTotalCost + taxCost
            console.log("Total cost with taxes", totalCostWithTaxes)
            newBalanceDue = parseFloat(this.props.move.data.move.balance_due) - parseFloat(this.props.move.data.move.total_cost) + parseFloat(totalCostWithTaxes)

            let fieldsToUpdate = [{
                    fieldId: `cost_hourly[${this.props.move.data.money.move_cost.id}][start]`,
                    value: this.props.move.data.money.start_time,
                },
                {
                    fieldId: `cost_hourly[${this.props.move.data.money.move_cost.id}][stop]`,
                    value: this.props.move.data.money.stop_time,
                },
                {
                    fieldId: `cost_hourly[${this.props.move.data.money.move_cost.id}][breaks]`,
                    value: this.props.move.data.money.move_cost.breaks,
                },
                {
                    fieldId: `fuel_cost[${
            this.props.move.data.money.move_cost.id
            }][kilometers]`,
                    value: value
                },
                {
                    fieldId: `fuel_cost[${
            this.props.move.data.money.move_cost.id
            }][fuel_cost]`,
                    value: newFuelcost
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

            if (this.timeout) clearTimeout(this.timeout);
            this.timeout = setTimeout(() => {
                this.props.updateFuelCostAmount(
                    this.props.move.data.move.id,
                    fieldsToUpdate,
                    newFuelcost.toFixed(2),
                    totalCostWithTaxes,
                    newBalanceDue,
                    pstTax,
                    hstTax
                );
            }, 1000);
        }

        /** Tip */
        // TODO
        if (type == "tip_cost") {
            value = value.replace("$", "");
            value = value ? value : 0;

            newTotalCost = parseFloat(this.props.move.data.move.total_cost) - parseFloat(this.props.move.data.move.gst_hst) - parseFloat(this.props.move.data.move.pst)
            console.log("NEW TOTAL COST without taxes", newTotalCost)
            newTotalCost = newTotalCost - parseFloat(this.props.move.data.money.tip.tip_cost || 0) + parseFloat(value)
            console.log("NEW TOTAL COST", newTotalCost)
            var { taxCost, pstTax, hstTax } = calculateTaxes(
                this.props.move.data.province_taxes,
                this.props.move.data.where,
                this.props.move.data.move,
                this.props.move.data.money.packing_supplies.total_packing || 0,
                newTotalCost - value,
            )
            console.log("Tax cost:", taxCost)
            console.log("PstTaxe:", pstTax)
            console.log("hstTax:", hstTax)
            totalCostWithTaxes = newTotalCost + taxCost
            console.log("Total cost with taxes", totalCostWithTaxes)
            newBalanceDue = parseFloat(this.props.move.data.move.balance_due) - parseFloat(this.props.move.data.move.total_cost) + parseFloat(totalCostWithTaxes)
            let fieldsToUpdate = [{
                    fieldId: `cost_hourly[${this.props.move.data.money.move_cost.id}][start]`,
                    value: this.props.move.data.money.start_time,
                },
                {
                    fieldId: `cost_hourly[${this.props.move.data.money.move_cost.id}][stop]`,
                    value: this.props.move.data.money.stop_time,
                },
                {
                    fieldId: `cost_hourly[${this.props.move.data.money.move_cost.id}][breaks]`,
                    value: this.props.move.data.money.move_cost.breaks,
                },
                {
                    fieldId: `tip[${
            this.props.move.data.money.tip.id
            }][amount]`,
                    value: value
                },
                {
                    fieldId: `tip[${
            this.props.move.data.money.tip.id
            }][tip_cost]`,
                    value: value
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

            if (this.timeout) clearTimeout(this.timeout);
            this.timeout = setTimeout(() => {
                this.props.updateTipCostAmount(
                    this.props.move.data.move.id,
                    fieldsToUpdate,
                    value,
                    totalCostWithTaxes,
                    newBalanceDue,
                    pstTax,
                    hstTax
                );
            }, 1000);
        }
    }

    /**
     * Manage onPressOk, start, stop, break
     * @param {*} action
     * @param {*} date
     */
    onPressOk = (action, date) => {
        let time;
        let timeConverted;
        let timeStart;
        let timeStop;
        let timeBreak;
        let timeDiff;
        let timeDiffDecimal;
        let timeDiffFormatted;
        let travel;
        let estimationTime;
        let allCost;
        let totalCostWithTaxes;
        let balanceDue;
        let totalTip = this.props.move && this.props.move.data && this.props.move.data.money && this.props.move.data.money.tip && this.props.move.data.money.tip.amount || 0
        switch (action) {
            //When confirm, start action and update the response, with received_pending=true
            case "confirm":
                this.props.setConfirmAction(this.props.move.data.move.id);
                break;
                //When confirm,   update_move action and update the sub_state manually because the API not return that value CHECK AGAIN
            case "start":
                time = `${(date.getHours() < 10 ? "0" : "") +
          date.getHours()}:${(date.getMinutes() < 10 ? "0" : "") +
          date.getMinutes()} hs`;
                timeConverted = tConv24(time);
                timeStart = timeConverted;
                timeBreak = this.props.move.data.money.move_cost.breaks ?
                    this.props.move.data.money.move_cost.breaks :
                    "0:0";
                timeStop = this.props.move.data.money.stop_time;
                travel = this.props.move.data.money.move_cost.travel;
                estimationTime = this.props.move.data.when.details.estimation_time;
                timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
                timeDiffDecimal = timeDiff['diffInDecimal'] || 0;
                timeDiffFormatted = timeDiff['diffFormatted'] || '00:00';

                console.log("time start", timeStart);
                console.log("time stop", timeStop);
                console.log("time diff", timeDiff);
                moveCostHourlyRate = this.props.move.data.money.move_cost.hourly_rate;

                allCost = recalculateAllCosts(
                    this.props.move.data.money.move_cost.move_cost,
                    this.props.move.data.money.move_cost.cost_type,
                    this.props.move.data.move.total_cost,
                    this.props.move.data.move.balance_due,
                    timeStop,
                    timeBreak,
                    travel,
                    timeDiffDecimal,
                    estimationTime,
                    moveCostHourlyRate,
                    this.props.move.data.move.discount_selected,
                    this.props.move.data.money.discount.amount,
                    this.props.move.data.money.discount.discount_type,
                    this.props.move.data.money.discount.discount,

                    this.props.move.data.move.discount2_selected,
                    this.props.move.data.money.discount.amount2,
                    this.props.move.data.money.discount.discount_type2,
                    this.props.move.data.money.discount.discount2,

                    this.props.move.data.move.discount3_selected,
                    this.props.move.data.money.discount.amount3,
                    this.props.move.data.money.discount.discount_type3,
                    this.props.move.data.money.discount.discount3,

                    this.props.move.data.money.fuel.fuel_cost,
                    this.props.move.data.money.fuel.fuel_type,
                    this.props.move.data.money.fuel.amount,

                    this.props.move.data.money.insurance.insurance_cost,
                    this.props.move.data.money.insurance.insurance_type,
                    this.props.move.data.money.insurance.amount,
                    parseFloat(this.props.move.data.move.gst_hst) + parseFloat(this.props.move.data.move.pst)
                );

                console.log("All cost", allCost)
                var { taxCost, pstTax, hstTax } = calculateTaxes(
                    this.props.move.data.province_taxes,
                    this.props.move.data.where,
                    this.props.move.data.move,
                    this.props.move.data.money.packing_supplies.total_packing || 0,
                    allCost['newTotalCost'] - totalTip,
                )

                console.log("Tax cost", taxCost)

                console.log("NEW TOTAL COST", allCost['newTotalCost'])


                totalCostWithTaxes = parseFloat(allCost['newTotalCost']) + parseFloat(taxCost);
                balanceDue =
                    totalCostWithTaxes -
                    parseFloat(
                        this.props.move.data.move.payment &&
                        this.props.move.data.move.payment != "" ?
                        this.props.move.data.move.payment :
                        0
                    ) -
                    parseFloat(
                        this.props.move.data.move.deposit &&
                        this.props.move.data.move.deposit != "" ?
                        this.props.move.data.move.deposit :
                        0
                    );

                console.log("TAXES hst", hstTax)
                console.log("TAXES PST", pstTax)
                console.log("total cost with taxes", totalCostWithTaxes)

                this.props.setCostHourlyStartAction(
                    this.props.move.data.move.id,
                    this.props.move.data.money.move_cost.id,
                    allCost["newMoveCost"],
                    allCost["newDiscount1Cost"],
                    allCost["newDiscount2Cost"],
                    allCost["newDiscount3Cost"],
                    allCost["newFuelCost"],
                    allCost["newInsuranceCost"],
                    totalCostWithTaxes,
                    hstTax,
                    pstTax,
                    balanceDue,
                    timeStart,
                    // If time stop already set, then the substage will be the same
                    timeStop ? "Stop" : "Start",
                    timeDiffFormatted
                );
                break;
            case "break":
                time = `${(date.getHours() < 10 ? "0" : "") +
          date.getHours()}:${(date.getMinutes() < 10 ? "0" : "") +
          date.getMinutes()}`;

                timeStart = this.props.move.data.money.start_time;
                timeStop = this.props.move.data.money.stop_time;
                timeBreak = time;
                travel = this.props.move.data.money.move_cost.travel;
                timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
                timeDiffDecimal = timeDiff['diffInDecimal'] || 0;
                timeDiffFormatted = timeDiff['diffFormatted'] || '00:00';
                estimationTime = this.props.move.data.when.details.estimation_time;
                moveCostHourlyRate = this.props.move.data.money.move_cost.hourly_rate;

                allCost = recalculateAllCosts(
                    this.props.move.data.money.move_cost.move_cost,
                    this.props.move.data.money.move_cost.cost_type,
                    this.props.move.data.move.total_cost,
                    this.props.move.data.move.balance_due,
                    timeStop,
                    timeBreak,
                    travel,
                    timeDiffDecimal,
                    estimationTime,
                    moveCostHourlyRate,
                    this.props.move.data.move.discount_selected,
                    this.props.move.data.money.discount.amount,
                    this.props.move.data.money.discount.discount_type,
                    this.props.move.data.money.discount.discount,

                    this.props.move.data.move.discount2_selected,
                    this.props.move.data.money.discount.amount2,
                    this.props.move.data.money.discount.discount_type2,
                    this.props.move.data.money.discount.discount2,

                    this.props.move.data.move.discount3_selected,
                    this.props.move.data.money.discount.amount3,
                    this.props.move.data.money.discount.discount_type3,
                    this.props.move.data.money.discount.discount3,

                    this.props.move.data.money.fuel.fuel_cost,
                    this.props.move.data.money.fuel.fuel_type,
                    this.props.move.data.money.fuel.amount,

                    this.props.move.data.money.insurance.insurance_cost,
                    this.props.move.data.money.insurance.insurance_type,
                    this.props.move.data.money.insurance.amount,
                    parseFloat(this.props.move.data.move.gst_hst) + parseFloat(this.props.move.data.move.pst)
                );

                console.log("All cost", allCost)
                var { taxCost, pstTax, hstTax } = calculateTaxes(
                    this.props.move.data.province_taxes,
                    this.props.move.data.where,
                    this.props.move.data.move,
                    this.props.move.data.money.packing_supplies.total_packing || 0,
                    allCost['newTotalCost'] - totalTip,
                )

                console.log("Tax cost", taxCost)

                console.log("NEW TOTAL COST", allCost['newTotalCost'])


                totalCostWithTaxes = parseFloat(allCost['newTotalCost']) + parseFloat(taxCost);
                balanceDue =
                    totalCostWithTaxes -
                    parseFloat(
                        this.props.move.data.move.payment &&
                        this.props.move.data.move.payment != "" ?
                        this.props.move.data.move.payment :
                        0
                    ) -
                    parseFloat(
                        this.props.move.data.move.deposit &&
                        this.props.move.data.move.deposit != "" ?
                        this.props.move.data.move.deposit :
                        0
                    );

                console.log("TAXES hst", hstTax)
                console.log("TAXES PST", pstTax)
                console.log("total cost with taxes", totalCostWithTaxes)

                this.props.setCostHourlyBreakAction(
                    this.props.move.data.move.id,
                    this.props.move.data.money.move_cost.id,
                    allCost["newMoveCost"],
                    allCost["newDiscount1Cost"],
                    allCost["newDiscount2Cost"],
                    allCost["newDiscount3Cost"],
                    allCost["newFuelCost"],
                    allCost["newInsuranceCost"],
                    totalCostWithTaxes,
                    hstTax,
                    pstTax,
                    balanceDue,
                    timeBreak,
                    timeDiffFormatted
                );
                break;
            case "stop":
                console.log("stop on press ok");
                time = `${(date.getHours() < 10 ? "0" : "") +
          date.getHours()}:${(date.getMinutes() < 10 ? "0" : "") +
          date.getMinutes()} hs`;
                timeConverted = tConv24(time);
                timeStart = this.props.move.data.money.start_time;
                timeBreak = this.props.move.data.money.move_cost.breaks ?
                    this.props.move.data.money.move_cost.breaks :
                    "0:0";
                timeStop = timeConverted;
                travel = this.props.move.data.money.move_cost.travel;
                timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
                timeDiffDecimal = timeDiff['diffInDecimal'] || 0;
                timeDiffFormatted = timeDiff['diffFormatted'] || '00:00';
                console.log("time start", timeStart);
                console.log("time stop", timeStop);
                console.log("time diff", timeDiff);
                estimationTime = this.props.move.data.when.details.estimation_time;
                moveCostHourlyRate = this.props.move.data.money.move_cost.hourly_rate;

                allCost = recalculateAllCosts(
                    this.props.move.data.money.move_cost.move_cost,
                    this.props.move.data.money.move_cost.cost_type,
                    this.props.move.data.move.total_cost,
                    this.props.move.data.move.balance_due,
                    timeStop,
                    timeBreak,
                    travel,
                    timeDiffDecimal,
                    estimationTime,
                    moveCostHourlyRate,
                    this.props.move.data.move.discount_selected,
                    this.props.move.data.money.discount.amount,
                    this.props.move.data.money.discount.discount_type,
                    this.props.move.data.money.discount.discount,

                    this.props.move.data.move.discount2_selected,
                    this.props.move.data.money.discount.amount2,
                    this.props.move.data.money.discount.discount_type2,
                    this.props.move.data.money.discount.discount2,

                    this.props.move.data.move.discount3_selected,
                    this.props.move.data.money.discount.amount3,
                    this.props.move.data.money.discount.discount_type3,
                    this.props.move.data.money.discount.discount3,

                    this.props.move.data.money.fuel.fuel_cost,
                    this.props.move.data.money.fuel.fuel_type,
                    this.props.move.data.money.fuel.amount,

                    this.props.move.data.money.insurance.insurance_cost,
                    this.props.move.data.money.insurance.insurance_type,
                    this.props.move.data.money.insurance.amount,
                    parseFloat(this.props.move.data.move.gst_hst) + parseFloat(this.props.move.data.move.pst)
                );

                console.log("All cost", allCost)
                var { taxCost, pstTax, hstTax } = calculateTaxes(
                    this.props.move.data.province_taxes,
                    this.props.move.data.where,
                    this.props.move.data.move,
                    this.props.move.data.money.packing_supplies.total_packing || 0,
                    allCost['newTotalCost'] - totalTip,
                )

                console.log("Tax cost", taxCost)

                console.log("NEW TOTAL COST", allCost['newTotalCost'])


                totalCostWithTaxes = parseFloat(allCost['newTotalCost']) + parseFloat(taxCost);
                balanceDue =
                    totalCostWithTaxes -
                    parseFloat(
                        this.props.move.data.move.payment &&
                        this.props.move.data.move.payment != "" ?
                        this.props.move.data.move.payment :
                        0
                    ) -
                    parseFloat(
                        this.props.move.data.move.deposit &&
                        this.props.move.data.move.deposit != "" ?
                        this.props.move.data.move.deposit :
                        0
                    );

                console.log("TAXES hst", hstTax)
                console.log("TAXES PST", pstTax)
                console.log("total cost with taxes", totalCostWithTaxes)

                this.props.setCostHourlyStopAction(
                    this.props.move.data.move.id,
                    this.props.move.data.money.move_cost.id,
                    allCost["newMoveCost"],
                    allCost["newDiscount1Cost"],
                    allCost["newDiscount2Cost"],
                    allCost["newDiscount3Cost"],
                    allCost["newFuelCost"],
                    allCost["newInsuranceCost"],
                    totalCostWithTaxes,
                    hstTax,
                    pstTax,
                    balanceDue,
                    timeStop,
                    timeDiffFormatted
                );
                break;
            case "sendInvoice":
                // Set paynow to true
                console.log("SEND INVOICE?", true)
                this.props.setSendInvoiceStage(this.props.move.data.move.id, true);
                break;
            case "complete":
                console.log("onpress ok complete", this.props.move.data.move.balance_due);
                balanceDue = parseFloat(this.props.move.data.move.balance_due) - parseFloat(this.state.paymentAmount)
                this.props.updatePaymentAmount(this.props.move.data.move.id, this.props.move.data.money.move_cost.id, this.state.paymentAmount, balanceDue, this.state.receiverSelected, this.state.paymentTypeSelected);
                this.props.setCompleteStage(this.props.move.data.move.id);
                break;
            default:
                return;
        }
    };

    renderBadge(item, importance) {
        if (importance === "text_danger") {
            return (
                <Badge style={[styles.badgeContainer, { backgroundColor: "#ea4335" }]}>
          <Text style={styles.badgeText}>{item}</Text>
        </Badge>
            );
        } else if (importance === "text_warning") {
            return (
                <Badge style={[styles.badgeContainer, { backgroundColor: "#fbbc05" }]}>
          <Text style={styles.badgeText}>{item}</Text>
        </Badge>
            );
        } else if (importance === "text_success") {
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
            case "sendInvoice":
                // Set paynow to false
                console.log("SEND INVOICE?", false)
                this.props.setSendInvoiceStage(this.props.move.data.move.id, false);
                break;
            default:
                return;
        }
    };

    onCheck(option) {
        if (option == "payNow") {
            this.setState({ payNow: !this.state.payNow });
        }
    }

    closeInvoiceModal() {
        this.setState({ isInvoiceModal: false });
    }

    renderCompleteMoveModal = () => (
        <View style={{ flex: 1, padding: 24 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', alignSelf: 'flex-start', marginTop: 8, marginBottom: 8, color: '#444' }}>Payment</Text>
      <ScrollView
        style={{
          flexDirection: 'column',
          marginTop: 24
        }}
      >
        <Text style={styles.title}>Balance Due</Text>
        {this.props.move && this.props.move.data && this.props.move.data.move && this.props.move.data.move.balance_due && (
          <Text style={styles.text}>{`$ ${parseFloat(this.props.move.data.move.balance_due).toFixed(2) || 0}`}</Text>
        )}
        <Text style={styles.title}>Payment Received</Text>
        <Item regular>
          <Input
            placeholder="Enter payment"
            style={styles.textInput}
            placeholderTextColor="gray"
            onChangeText={text => this.setState({ paymentAmount: text })}
            defaultValue={"0"}
          />
        </Item>

        <Text style={styles.title}>Received By</Text>
        {/* <ListItem onPress={() => this.setState({ receiverSelected: 'Driver' })}>
          <Left>
            <Text>Driver</Text>
          </Left>
          <Right>
            <Radio selected={this.state.receiverSelected === 'Driver'} />
          </Right>
        </ListItem> */}
        <ListItem onPress={() => this.setState({ receiverSelected: 'Truck' })}>
          <Left>
            <Text>Truck</Text>
          </Left>
          <Right>
            <Radio style={styles.modifiedRadio} selected={this.state.receiverSelected === 'Truck'} />
          </Right>
        </ListItem>
        <ListItem onPress={() => this.setState({ receiverSelected: 'Company' })}>
          <Left>
            <Text>Company</Text>
          </Left>
          <Right>
            <Radio style={styles.modifiedRadio} selected={this.state.receiverSelected === 'Company'} />
          </Right>
        </ListItem>

        <Text style={styles.title}>Payment Type</Text>
        <ListItem onPress={() => this.setState({ paymentTypeSelected: 'Cash' })}>
          <Left>
            <Text>Cash</Text>
          </Left>
          <Right>
            <Radio style={styles.modifiedRadio} selected={this.state.paymentTypeSelected === 'Cash'} />
          </Right>
        </ListItem>
        <ListItem onPress={() => this.setState({ paymentTypeSelected: 'Credit' })}>
          <Left>
            <Text>Credit</Text>
          </Left>
          <Right>
            <Radio style={styles.modifiedRadio} selected={this.state.paymentTypeSelected === 'Credit'} />
          </Right>
        </ListItem>
        <ListItem onPress={() => this.setState({ paymentTypeSelected: 'Debit' })}>
          <Left>
            <Text>Debit</Text>
          </Left>
          <Right>
            <Radio style={styles.modifiedRadio} selected={this.state.paymentTypeSelected === 'Debit'} />
          </Right>
        </ListItem>
        <ListItem onPress={() => this.setState({ paymentTypeSelected: 'Interac' })}>
          <Left>
            <Text>Interac</Text>
          </Left>
          <Right>
            <Radio style={styles.modifiedRadio} selected={this.state.paymentTypeSelected === 'Interac'} />
          </Right>
        </ListItem>
      </ScrollView>

      {!this.props.isFetching && this.props.move && this.props.move.data && this.props.move.data.move && (
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            position: "absolute",
            padding: 8,
            left: 0,
            right: 0,
            bottom: 0,
            marginBottom: 16
          }}
        >
          <Button style={[ styles.modalBtn, styles.modalBtnSecondary ]} onPress={this.toggleCompleteModal.bind(this)}> 
            <Text style={{ fontSize: 14, color: "#444" }}>Cancel</Text> 
          </Button>
          <Button
            // style={{ height: 40, width: 150, justifyContent: 'center' }}
            style={((parseFloat(this.props.move.data.move.balance_due) != parseFloat(this.state.paymentAmount))
              || (!this.state.paymentTypeSelected)
              || (!this.state.receiverSelected)) ? styles.modalBtnDisabled : styles.modalBtn}
            disabled={(parseFloat(this.props.move.data.move.balance_due) != parseFloat(this.state.paymentAmount))
              || (!this.state.paymentTypeSelected)
              || (!this.state.receiverSelected)}
            onPress={this.acceptCompleteModal.bind(this)}
          >
            <Text style={((parseFloat(this.props.move.data.move.balance_due) != parseFloat(this.state.paymentAmount))
              || (!this.state.paymentTypeSelected)
              || (!this.state.receiverSelected)) ? styles.modalBtnTextDisabled : styles.modalBtnText}>accept</Text>
          </Button>
        </View>
      )}
    </View>
    );

    render = () => {
        const {
            move,
            updateCostsSelected,
            updatePaymentType,
            updatePaymentAmount
        } = this.props;
        const {
            permissions,
            alert,
            isComplete,
            actionColor,
            actionIcon,
            actionName,
            totalTaxes,
            totalCost,
            balanceDue
        } = this.state;
        console.log("PROPS", this.props.move)
        console.log("STATE", this.state)
        return (
            <Container>
        <KeyboardAvoidingView
          behavior="padding"
          style={styles.container}
          keyboardVerticalOffset={80}
        >
          {move.isFetching ? (
            <ActivityIndicator
              animation={true}
              color={this.props.navigation.getParam("color")}
              style={{ padding: 20 }}
              size="large"
            />
          ) : (
              <ScrollView>
                {alert ? (
                  <Text style={styles.cardConfirmationText}>
                    <FontAwesome name='exclamation-triangle' size={12} color="#e74c3c" />
                    {alert}
                  </Text>
                ) : null}

                {move.data.who ? (
                  <ExpandableCard
                    title="Who"
                    icon="user"
                    info={move.data.who.name != "" ? move.data.who.name : ""}
                    move={move.data.move}
                  >
                    <WhoSection who={move.data.who} />
                    {this.renderAlerts(move.data.who.move_type_alert, move.data.who.move_type_alert_importance)}
                    {this.renderAlerts(move.data.who.move_source_alert, move.data.who.move_source_alert_importance)}
                  </ExpandableCard>
                ) : null}

                {move.data.what ? (
                  <ExpandableCard
                    title="What"
                    icon="suitcase"
                    info={
                      (move.data.what.cargo_type != ""
                        ? move.data.what.cargo_type
                        : "") +
                      (move.data.what.descriptor != ""
                        ? " | " + move.data.what.descriptor
                        : "")
                    }
                    move={move.data.move}
                  >
                    <WhatSection what={move.data.what} />
                    {this.renderAlerts(move.data.what.cargo_alert_id, move.data.what.cargo_alert_importance)}
                  </ExpandableCard>
                ) : null}

                {move.data.where ? (
                  <ExpandableCard
                    title="Where"
                    icon="location-arrow"
                    info={
                      (move.data.where.location_from.length > 0 && move.data.where.location_from[0].locale != ""
                        ? move.data.where.location_from[0].locale
                        : "") +
                      (move.data.where.location_to.length > 0 && move.data.where.location_to[0].locale != ""
                        ? " | " + move.data.where.location_to[0].locale
                        : "")
                    }
                    move={move.data.move}
                  >
                    <WhereSection where={move.data.where} />
                    {move.data.where.location_from.map((where) => (
                      this.renderAlerts(where.access_alert_id, where.access_alert_importance)
                    ))}
                    {move.data.where.location_to.map((where) => (
                      this.renderAlerts(where.access_alert_id, where.access_alert_importance)
                    ))}
                  </ExpandableCard>
                ) : null}

                {move.data.when ? (
                  <ExpandableCard
                    title="When"
                    icon="clock-o"
                    info={
                      move.data.when.details.estimation_time != ""
                        ? "Est: " + move.data.when.details.estimation_time
                        : ""
                    }
                    move={move.data.move}
                  >
                    <WhenSection when={move.data.when} />
                    {this.renderAlerts(move.data.when.details.time_alert_id, move.data.when.details.time_alert_importance)}
                  </ExpandableCard>
                ) : null}

                {move.data.how ? (
                  <ExpandableCard
                    title="How"
                    icon="truck"
                    info={
                      (move.data.how.truck.truck.description != ""
                        ? move.data.how.truck.truck.description
                        : "") +
                      (move.data.how.truck.user
                        ? " | " + move.data.how.truck.user.name
                        : "")
                    }
                    move={move.data.move}
                  >
                    <HowSection how={move.data.how} />
                    {this.renderAlerts(move.data.how.truck.equipment_alert_id, move.data.how.equipment_alert_importance)}
                  </ExpandableCard>
                ) : null}

                {move.data.money && permissions && permissions.includes('view_how_much') ? (
                  <ExpandableCard
                    title={"Money"}
                    icon="dollar"
                    info={"Balance Due: $" + balanceDue}
                    move={move.data.move}
                  >
                    <MoneySection
                      money={move.data.money}
                      move={move.data.move}
                      where={move.data.where}
                      provinceTaxes={move.data.province_taxes}
                      payment={move.data.payment}
                      actionName={actionName}
                      isComplete={isComplete}
                      totalTaxes={totalTaxes}
                      totalCost={totalCost}
                      balanceDue={balanceDue}
                      handleActionButton={this.handleActionButton.bind(this)}
                      onChangeTextHandler={this.onChangeTextHandler.bind(this)}
                      updatePaymentType={updatePaymentType}
                      updatePaymentAmount={updatePaymentAmount}
                      updateCostsSelected={updateCostsSelected}
                    />
                  </ExpandableCard>
                ) : null}

                {/*Empty space to prevent overlap FAB button with the last card*/}
                <View style={{ height: 100 }} />
              </ScrollView>
            )}
        </KeyboardAvoidingView>

        {!move.isFetching &&
          (actionName === "start" || actionName === "stop") ? (
            <FabTimePicker
              type={actionName}
              backgroundColor={actionColor}
              icon={actionIcon}
              handleActionButton={this.handleActionButton.bind(this)}
            />
          ) : null}

        {!move.isFetching &&
          (!isComplete &&
            (move.data.sub_stage !== "Payment" &&
              move.data.sub_stage !== "Post" &&
              actionName !== "start" &&
              actionName !== "stop")) ? (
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
          ) : null}

        <Spinner
          visible={move.updating}
          textContent={"Updating costs..."}
          textStyle={styles.spinnerTextStyle}
        />
        {!move.isFetching && (
          <Modal isVisible={this.state.isCompleteMoveModal} style={styles.modal}
            onBackButtonPress={() => this.toggleCompleteModal()} propagateSwipe>
            {this.renderCompleteMoveModal()}
          </Modal>
        )}
      </Container>
        );
    };
}

var styles = StyleSheet.create({
    modifiedRadio: {

    },
    noBottomMargin: {
        marginBottom: 0,
    },
    modalBtnTextDisabled: {
        color: '#ddd',
        fontSize: 14,
    },
    modalBtnText: {
        fontSize: 14,
    },
    modalBtn: {
        height: 48,
        width: 128,
        justifyContent: 'center',
        borderRadius: 200,
        marginLeft: 16,
        marginRight: 16,
        backgroundColor: '#4285f4',
        elevation: 0
    },
    modalBtnDisabled: {
        height: 48,
        width: 128,
        justifyContent: 'center',
        borderRadius: 200,
        marginLeft: 16,
        marginRight: 16,
        backgroundColor: '#f8f8f8'
    },
    modalBtnSecondary: {
        backgroundColor: "#eeeeee",
    },
    container: {
        flex: 1,
        backgroundColor: "#fff",
        padding: 5
    },
    modal: {
        backgroundColor: "white",
        alignSelf: "center",
        flex: 1,
        width: 344,
        borderRadius: 8,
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
    title: {
        fontWeight: 'bold',
        color: '#444',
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
        elevation: 4, //Android Shadow
        shadowOpacity: 0.3, //IOS Shadow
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
    }
});

MoveDetailScreen.navigationOptions = ({ navigation }) => {
    return {
        title: getFormattedDate(navigation.getParam("moveTime")) +
            " | " +
            navigation.getParam("clientName"),
        headerTintColor: "#fff",
        headerStyle: {
            backgroundColor: navigation.getParam("color")
        },
        // headerRight: (
        //   <Button transparent
        //     onPress={() => navigation.navigate('Chat', {
        //       color: navigation.getParam("color"),
        //     })}>
        //     <Icon
        //       name="md-chatbubbles"
        //       style={{ color: 'white', fontSize: 26, marginTop: 15 }}
        //     />
        // </Button>
        // ),
    };
};