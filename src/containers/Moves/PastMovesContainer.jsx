import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { pastMovesAction } from "../../actions/Moves/movesAction";
import MovesScreen from "../../screens/Moves/MovesScreen";

const mapStateToProps = state => ({
  moves: state.pastMove,
  headerType: "booked",
  headerOpen: state.headerReducer.openBooked,
  headerSearchStatus: state.headerReducer.loadingBooked
});
const mapDispatchToProps = dispatch => ({
  fetchMyMoves: bindActionCreators(pastMovesAction, dispatch)
});

const MovesContainer = connect(
  mapStateToProps,
  mapDispatchToProps
)(MovesScreen);

export default MovesContainer;
