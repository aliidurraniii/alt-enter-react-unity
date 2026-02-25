import { useNavigate, useParams } from 'react-router-dom';
import { UnityWebGL } from '../components';
import { GAMES } from '../data';

export const GamePlayLocked = () => {
  const navigate = useNavigate();
  const { gameId } = useParams<{ gameId: string }>();
  const game = GAMES.find((g) => g.id === gameId);

  if (!game) {
    navigate('/', { replace: true });
    return null;
  }

  return (
    <UnityWebGL
      gameConfig={game}
      onBack={() => navigate('/', { replace: true })}
    />
  );
};
