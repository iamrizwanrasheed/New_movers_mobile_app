import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { myMovesAction } from "../../actions/Moves/movesAction";
import MovesScreen from "../../screens/Moves/MovesScreen";

const mapStateToProps = state => ({
  moves: state.myMove,
  headerType: state.headerReducer.headerType,
  headerSearchStatus: state.headerReducer.loadingComplete,
  headerOpen: true
});
const mapDispatchToProps = dispatch => ({
  fetchMyMoves: bindActionCreators(myMovesAction, dispatch)
});

const SearchMovesContainer = connect(
  mapStateToProps,
  mapDispatchToProps
)(MovesScreen);

export default SearchMovesContainer;
