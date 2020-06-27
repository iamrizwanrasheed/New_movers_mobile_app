import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { myMovesAction } from "../../actions/Moves/movesAction";
import MovesScreen from "../../screens/Moves/MovesScreen";

const mapStateToProps = state => ({
  moves: state.myMove,
  headerType: "",
  headerSearchStatus: false,
  headerOpen: false
});
const mapDispatchToProps = dispatch => ({
  fetchMyMoves: bindActionCreators(myMovesAction, dispatch)
});

const MovesContainer = connect(
  mapStateToProps,
  mapDispatchToProps
)(MovesScreen);

export default MovesContainer;
