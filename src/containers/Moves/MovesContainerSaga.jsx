import { useSelector, useDispatch } from "react-redux";
import { Creators as movesActions } from "../../store/ducks/moves";
import MovesScreen from "../../screens/Moves/MovesScreen";

function MovesContainer() {
  const { moves } = useSelector(state => state);
  const dispath = useDispatch();

  return (
    <MovesScreen
      moves={moves}
      fetchMyMoves={dispath(movesActions.moves_request())}
    />
  );
}

export default MovesContainer;
