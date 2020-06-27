import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { pastMovesAction } from "../../actions/Moves/movesAction";
import MovesScreen from "../../screens/Moves/MovesScreen";

const mapStateToProps = state => ({
  moves: state.pastMove,
  headerType: "",
  headerSearchStatus: false,
  headerOpen: false
});
const mapDispatchToProps = dispatch => ({
  fetchMyMoves: bindActionCreators(pastMovesAction, dispatch)
});

const MovesContainer = connect(
  mapStateToProps,
  mapDispatchToProps
)(MovesScreen);

export default MovesContainer;
