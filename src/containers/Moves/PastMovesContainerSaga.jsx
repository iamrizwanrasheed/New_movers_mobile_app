import { useSelector, useDispatch } from "react-redux";
import { Creators as pastMovesActions } from "../../store/ducks/pastMoves";
import MovesScreen from "../../screens/Moves/MovesScreen";

function MovesContainer() {
  const { pastMoves } = useSelector(state => state);
  const dispath = useDispatch();

  return (
    <MovesScreen
      moves={pastMoves}
      fetchMyMoves={dispath(pastMovesActions.past_moves_request())}
    />
  );
}

export default MovesContainer;
