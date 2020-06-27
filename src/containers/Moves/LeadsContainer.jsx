import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { leadsMovesAction } from "../../actions/Moves/movesAction";
import MovesScreen from "../../screens/Moves/MovesScreen";

const mapStateToProps = state => ({
  moves: state.leadsMoves,
  headerType: "",
  headerSearchStatus: false,
  headerOpen: false
});
const mapDispatchToProps = dispatch => ({
  fetchMyMoves: bindActionCreators(leadsMovesAction, dispatch)
});

const LeadsContainer = connect(
  mapStateToProps,
  mapDispatchToProps
)(MovesScreen);

export default LeadsContainer;
