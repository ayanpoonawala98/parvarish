'use client';

import type { ComponentType } from 'react';
import { MatchSame } from './games/MatchSame';
import { ColourSort, SizeSort } from './games/Sorting';
import { CountTap } from './games/Counting';
import { MemoryPairs } from './games/MemoryPairs';
import { CountBeats, ListenPick } from './games/Listening';
import { OddOneOut, PatternNext, SequenceSteps } from './games/Patterns';
import { WordBuild } from './games/Words';
import { Feelings } from './games/Feelings';
import { TargetNumber } from './games/Numbers';
import { PathGame } from './games/PathGame';
import { CodeSteps } from './games/Coding';
import { FrogHop } from './games/Hop';

/** id from content/playGames.ts to the component that plays it. */
const GAME_COMPONENTS: Record<string, ComponentType> = {
  'p-match': MatchSame,
  'p-colour': ColourSort,
  'p-size': SizeSort,
  'p-count': CountTap,
  'p-memory': MemoryPairs,
  'p-listen': ListenPick,
  'p-beats': CountBeats,
  'p-pattern': PatternNext,
  'p-sequence': SequenceSteps,
  'p-path': PathGame,
  'p-word': WordBuild,
  'p-code': CodeSteps,
  'p-hop': FrogHop,
  'p-odd': OddOneOut,
  'p-feelings': Feelings,
  'p-target': TargetNumber,
};

export function GameSwitch({ id }: { id: string }) {
  const Game = GAME_COMPONENTS[id];
  if (!Game) return <p className="small muted">This game is not in the build yet.</p>;
  return <Game />;
}

export const registeredGameIds = Object.keys(GAME_COMPONENTS);
