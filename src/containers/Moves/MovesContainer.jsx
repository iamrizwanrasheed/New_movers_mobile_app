import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { movesAction } from "../../actions/Moves/movesAction";
import MovesScreen from "../../screens/Moves/MovesScreen";

const mapStateToProps = state => ({
  moves: state.moves,
  headerType: "lead",
  headerOpen: state.headerReducer.openLead,
  headerSearchStatus: state.headerReducer.loadingLead
});
const mapDispatchToProps = dispatch => ({
  fetchMyMoves: bindActionCreators(movesAction, dispatch)
});

const MovesContainer = connect(
  mapStateToProps,
  mapDispatchToProps
)(MovesScreen);

export default MovesContainer;
