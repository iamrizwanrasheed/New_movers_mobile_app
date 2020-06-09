import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import {
  pastMovesAction,
  pastMovesActionForScroll
} from "../../actions/Moves/movesAction";
import MovesScreen from "../../screens/Moves/MovesScreen";

const mapStateToProps = state => ({ moves: state.pastMove });
const mapDispatchToProps = dispatch => ({
  fetchMyMoves: bindActionCreators(pastMovesAction, dispatch),
  fetchMyMovesForScroll: bindActionCreators(pastMovesActionForScroll, dispatch)
});

const MovesContainer = connect(
  mapStateToProps,
  mapDispatchToProps
)(MovesScreen);

export default MovesContainer;
