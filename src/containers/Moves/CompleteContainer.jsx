import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import {
  completeMovesAction,
  completeMovesActionForScroll
} from "../../actions/Moves/movesAction";
import MovesScreen from "../../screens/Moves/MovesScreen";

const mapStateToProps = state => ({
  moves: state.completeMoves,
  headerType: "",
  headerSearchStatus: false,
  headerOpen: false,
  screen:"completed"
});
const mapDispatchToProps = dispatch => ({
  fetchMyMoves: bindActionCreators(completeMovesAction, dispatch),
  fetchMyMovesForScroll: bindActionCreators(
    completeMovesActionForScroll,
    dispatch
  )
});

const CompleteContainer = connect(
  mapStateToProps,
  mapDispatchToProps
)(MovesScreen);

export default CompleteContainer;
