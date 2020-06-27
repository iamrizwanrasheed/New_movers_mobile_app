import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { completeMovesAction } from "../../actions/Moves/movesAction";
import MovesScreen from "../../screens/Moves/MovesScreen";

const mapStateToProps = state => ({
  moves: state.completeMoves,
  headerType: "",
  headerSearchStatus: false,
  headerOpen: false
});
const mapDispatchToProps = dispatch => ({
  fetchMyMoves: bindActionCreators(completeMovesAction, dispatch)
});

const CompleteContainer = connect(
  mapStateToProps,
  mapDispatchToProps
)(MovesScreen);

export default CompleteContainer;
