/* eslint-disable no-nested-ternary */
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
// import { headerMovesAction } from "../../actions/Moves/movesAction";
import MovesScreen from "../../screens/Moves/MovesScreen";

const mapStateToProps = state => ({
  moves:
    state.headerReducer.headerType === "lead"
      ? state.leadsMoves
      : state.headerReducer.headerType === "booked"
      ? state.bookedMoves
      : state.headerReducer.headerType === "complete" && state.completeMoves,
  headerType: state.headerReducer.headerType,
  headerSearchStatus: state.headerReducer.loadingComplete,
  headerOpen: true
});
const mapDispatchToProps = dispatch => ({
  fetchMyMoves: bindActionCreators(() => {}, dispatch),
  fetchMyMovesForScroll: bindActionCreators(() => {}, dispatch)
});

const SearchMovesContainer = connect(
  mapStateToProps,
  mapDispatchToProps
)(MovesScreen);

export default SearchMovesContainer;
