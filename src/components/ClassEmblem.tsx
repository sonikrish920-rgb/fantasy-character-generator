import {
  BookOpen,
  Compass,
  Crosshair,
  Flame,
  Music,
  Shield,
  Sparkles,
  Sun,
  Swords,
} from 'lucide-react';
import type { CharacterClassId } from '../data/fantasyData';

interface ClassEmblemProps {
  classId: CharacterClassId;
  className?: string;
}

export function ClassEmblem({ classId, className = 'w-6 h-6' }: ClassEmblemProps) {
  switch (classId) {
    case 'warrior':
      return <Swords className={className} aria-hidden="true" />;
    case 'mage':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'rogue':
      return <Crosshair className={className} aria-hidden="true" />;
    case 'ranger':
      return <Compass className={className} aria-hidden="true" />;
    case 'paladin':
      return <Shield className={className} aria-hidden="true" />;
    case 'cleric':
      return <Sun className={className} aria-hidden="true" />;
    case 'bard':
      return <Music className={className} aria-hidden="true" />;
    case 'warlock':
      return <Flame className={className} aria-hidden="true" />;
    default:
      return <BookOpen className={className} aria-hidden="true" />;
  }
}
