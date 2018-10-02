import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import {
  moveDetailsAction,
  setConfirmAction,
  setConfirmDataInit,
  setCostHourlyStartAction,
  setCostHourlyStartDataInit,
  setCostHourlyStopAction,
  setCostHourlyStopDataInit,
  setCostHourlyTotalAction,
  setCostHourlyTotalDataInit,
  setCostHourlyBreakAction,
  setCostHourlyBreakDataInit,
  setCompleteStage,
  getPaymentState
} from "../../actions/Moves/moveDetailAction";
import MoveDetailScreen from "../../screens/Moves/MoveDetailScreen";

const mapStateToProps = state => {
  return { move: state.moveDetail };
};
const mapDispatchToProps = dispatch => {
  return {
    getMoveDetails: bindActionCreators(moveDetailsAction, dispatch),
    setConfirmAction: bindActionCreators(setConfirmAction, dispatch),
    setCostHourlyStartAction: bindActionCreators(
      setCostHourlyStartAction,
      dispatch
    ),
    setCostHourlyStartDataInit: bindActionCreators(
      setCostHourlyStartDataInit,
      dispatch
    ),
    setConfirmDataInit: bindActionCreators(setConfirmDataInit, dispatch),
    setCostHourlyStopAction: bindActionCreators(
      setCostHourlyStopAction,
      dispatch
    ),
    setCostHourlyStopDataInit: bindActionCreators(
      setCostHourlyStopDataInit,
      dispatch
    ),
    setCostHourlyTotalAction: bindActionCreators(
      setCostHourlyTotalAction,
      dispatch
    ),
    setCostHourlyTotalDataInit: bindActionCreators(
      setCostHourlyTotalDataInit,
      dispatch
    ),
    setCostHourlyBreakAction: bindActionCreators(
      setCostHourlyBreakAction,
      dispatch
    ),
    setCostHourlyBreakDataInit: bindActionCreators(
      setCostHourlyBreakDataInit,
      dispatch
    ),
    setCompleteStage: bindActionCreators(setCompleteStage, dispatch),
    getPaymentState: bindActionCreators(getPaymentState, dispatch)
  };
};

const MoveDetailContainer = connect(
  mapStateToProps,
  mapDispatchToProps
)(MoveDetailScreen);

export default MoveDetailContainer;
