import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { movesAction } from "../../actions/Moves/movesAction";
import MovesScreen from "../../screens/Moves/MovesScreen";

const mapStateToProps = state => {
  return { moves: state.moves };
};
const mapDispatchToProps = dispatch => {
  return {
    fetchMyMoves: bindActionCreators(movesAction, dispatch)
  };
};

const MovesContainer = connect(
  mapStateToProps,
  mapDispatchToProps
)(MovesScreen);

export default MovesContainer;
