import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import {
  movesAction,
  movesActionForScroll
} from "../../actions/Moves/movesAction";
import MovesScreen from "../../screens/Moves/MovesScreen";

const mapStateToProps = state => ({ moves: state.moves });
const mapDispatchToProps = dispatch => ({
  fetchMyMoves: bindActionCreators(movesAction, dispatch),
  fetchMyMovesForScroll: bindActionCreators(movesActionForScroll, dispatch)
});

const MovesContainer = connect(
  mapStateToProps,
  mapDispatchToProps
)(MovesScreen);

export default MovesContainer;
