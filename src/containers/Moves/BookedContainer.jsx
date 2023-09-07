import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import {
  bookedMovesAction,
  bookedMovesActionForScroll
} from "../../actions/Moves/movesAction";
import MovesScreen from "../../screens/Moves/MovesScreen";

const mapStateToProps = state => ({
  moves: state.bookedMoves,
  headerType: "",
  headerSearchStatus: false,
  headerOpen: false,
  screen:"booked"
});


const mapDispatchToProps = dispatch => ({
  fetchMyMoves: bindActionCreators(bookedMovesAction, dispatch),
  fetchMyMovesForScroll: bindActionCreators(
    bookedMovesActionForScroll,
    dispatch
  )
});

const BookedContainer = connect(
  mapStateToProps,
  mapDispatchToProps
)(MovesScreen);

export default BookedContainer;
