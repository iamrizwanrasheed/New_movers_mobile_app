import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import {
  leadsMovesAction,
  leadsMovesActionForScroll
} from "../../actions/Moves/movesAction";
import MovesScreen from "../../screens/Moves/MovesScreen";

const mapStateToProps = state => ({
  moves: state.leadsMoves,
  headerType: "",
  headerSearchStatus: false,
  headerOpen: false,
  screen:"leads"
});
const mapDispatchToProps = dispatch => ({
  fetchMyMoves: bindActionCreators(leadsMovesAction, dispatch),
  fetchMyMovesForScroll: bindActionCreators(leadsMovesActionForScroll, dispatch)
});

const LeadsContainer = connect(
  mapStateToProps,
  mapDispatchToProps
)(MovesScreen);

export default LeadsContainer;
