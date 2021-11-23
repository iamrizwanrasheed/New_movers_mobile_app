import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import {
  moveDetailsAction,
  setConfirmAction,
  setMinimumTotalTimeAction,
  setEstimatedWorkTimeAction,
  setCostHourlyStartAction,
  setCostHourlyStopAction,
  setCostHourlyBreakAction,
  setCostHourlyTravelAction,
  setCompleteStage,
  setSendInvoiceStage,
  updateDiscount1Type,
  updateDiscount1Amount,
  updateDiscount1Notes,
  updateDiscount2Type,
  updateDiscount2Amount,
  updateDiscount2Notes,
  updateDiscount3Type,
  updateDiscount3Amount,
  updateDiscount3Notes,
  updateCostsSelected,
  updateMoveCostType,
  updateMoveHourlyRate,
  updateMoveCargoWeight,
  updateCharges,
  updatePaymentAmount,
  updatePackingAmount,
  updateOtherCostAmount,
  updateSurchargeCostAmount,
  updateTipCostAmount,
  updateSettlementCostAmount,
  updateFuelType,
  updateFuelAmount,
  updateFuelKilometers,
  updateInsuranceType,
  updateInsuranceAmount,
  updateInsuranceValuation,
  updateFerryCostAmount,
  updateDeposit,
  updateGstTaxChecked,
  updatePstTaxChecked,
  updateStairChargeType,
  updateStairChargeAmount,
  updateStairChargeStairs,
  confirmAction,
  updatePianoSurchargeCostAmount,
  getDataSuccess
} from "../../actions/Moves/moveDetailAction";
import MoveDetailScreen from "../../screens/Moves/MoveDetailScreen";

const mapStateToProps = state => ({ move: state.moveDetail });
const mapDispatchToProps = dispatch => ({
  confirmAction: bindActionCreators(confirmAction, dispatch),
  getMoveDetails: bindActionCreators(moveDetailsAction, dispatch),
  updateCharges: bindActionCreators(updateCharges, dispatch),
  updateMoveCostType: bindActionCreators(updateMoveCostType, dispatch),
  updateMoveHourlyRate: bindActionCreators(updateMoveHourlyRate, dispatch),
  updateMoveCargoWeight: bindActionCreators(updateMoveCargoWeight, dispatch),
  updatePaymentAmount: bindActionCreators(updatePaymentAmount, dispatch),
  updatePackingAmount: bindActionCreators(updatePackingAmount, dispatch),
  updateOtherCostAmount: bindActionCreators(updateOtherCostAmount, dispatch),
  updateSurchargeCostAmount: bindActionCreators(
    updateSurchargeCostAmount,
    dispatch
  ),
  updateTipCostAmount: bindActionCreators(updateTipCostAmount, dispatch),
  updateFuelType: bindActionCreators(updateFuelType, dispatch),
  updateFuelAmount: bindActionCreators(updateFuelAmount, dispatch),
  updateFuelKilometers: bindActionCreators(updateFuelKilometers, dispatch),
  updateInsuranceType: bindActionCreators(updateInsuranceType, dispatch),
  updateInsuranceAmount: bindActionCreators(updateInsuranceAmount, dispatch),
  updateInsuranceValuation: bindActionCreators(
    updateInsuranceValuation,
    dispatch
  ),
  updateCostsSelected: bindActionCreators(updateCostsSelected, dispatch),
  setConfirmAction: bindActionCreators(setConfirmAction, dispatch),
  setCostHourlyStartAction: bindActionCreators(
    setCostHourlyStartAction,
    dispatch
  ),
  setCostHourlyStopAction: bindActionCreators(
    setCostHourlyStopAction,
    dispatch
  ),
  setCostHourlyBreakAction: bindActionCreators(
    setCostHourlyBreakAction,
    dispatch
  ),
  setCostHourlyTravelAction: bindActionCreators(
    setCostHourlyTravelAction,
    dispatch
  ),
  setMinimumTotalTimeAction: bindActionCreators(
    setMinimumTotalTimeAction,
    dispatch
  ),
  setEstimatedWorkTimeAction: bindActionCreators(
    setEstimatedWorkTimeAction,
    dispatch
  ),
  setCompleteStage: bindActionCreators(setCompleteStage, dispatch),
  setSendInvoiceStage: bindActionCreators(setSendInvoiceStage, dispatch),
  updateDiscount1Type: bindActionCreators(updateDiscount1Type, dispatch),
  updateDiscount1Amount: bindActionCreators(updateDiscount1Amount, dispatch),
  updateDiscount1Notes: bindActionCreators(updateDiscount1Notes, dispatch),
  updateDiscount2Type: bindActionCreators(updateDiscount2Type, dispatch),
  updateDiscount2Amount: bindActionCreators(updateDiscount2Amount, dispatch),
  updateDiscount2Notes: bindActionCreators(updateDiscount2Notes, dispatch),
  updateDiscount3Type: bindActionCreators(updateDiscount3Type, dispatch),
  updateDiscount3Amount: bindActionCreators(updateDiscount3Amount, dispatch),
  updateDiscount3Notes: bindActionCreators(updateDiscount3Notes, dispatch),
  updateFerryCostAmount: bindActionCreators(updateFerryCostAmount, dispatch),
  updatePianoSurchargeCostAmount: bindActionCreators(
    updatePianoSurchargeCostAmount,
    dispatch
  ),
  updateSettlementCostAmount: bindActionCreators(
    updateSettlementCostAmount,
    dispatch
  ),
  updateDeposit: bindActionCreators(updateDeposit, dispatch),
  updateGstTaxChecked: bindActionCreators(updateGstTaxChecked, dispatch),
  updatePstTaxChecked: bindActionCreators(updatePstTaxChecked, dispatch),
  updateStairChargeType: bindActionCreators(updateStairChargeType, dispatch),
  updateStairChargeAmount: bindActionCreators(
    updateStairChargeAmount,
    dispatch
  ),
  updateStairChargeStairs: bindActionCreators(
    updateStairChargeStairs,
    dispatch
  ),
  getDataSuccess: bindActionCreators(getDataSuccess, dispatch)
});

const MoveDetailContainer = connect(
  mapStateToProps,
  mapDispatchToProps
)(MoveDetailScreen);

export default MoveDetailContainer;
