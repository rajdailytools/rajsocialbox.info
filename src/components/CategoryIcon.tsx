import {
  Activity,
  AtSign,
  BarChart3,
  BookOpen,
  Calendar,
  Hash,
  Image,
  Instagram,
  Megaphone,
  PenTool,
  Share2,
  TrendingUp,
  UserSquare2,
  Video,
  Youtube,
} from 'lucide-react';
import type { CategoryIconName } from '../content/categories';

interface CategoryIconProps {
  name: CategoryIconName;
  size?: number;
  className?: string;
}

export function CategoryIcon({ name, size = 20, className = '' }: CategoryIconProps) {
  const props = { size, className, strokeWidth: 1.9 };
  switch (name) {
    case 'Instagram':
      return <Instagram {...props} />;
    case 'Share2':
      return <Share2 {...props} />;
    case 'Youtube':
      return <Youtube {...props} />;
    case 'UserSquare2':
      return <UserSquare2 {...props} />;
    case 'Hash':
      return <Hash {...props} />;
    case 'AtSign':
      return <AtSign {...props} />;
    case 'PenTool':
      return <PenTool {...props} />;
    case 'Image':
      return <Image {...props} />;
    case 'Video':
      return <Video {...props} />;
    case 'Activity':
      return <Activity {...props} />;
    case 'BarChart3':
      return <BarChart3 {...props} />;
    case 'Calendar':
      return <Calendar {...props} />;
    case 'Megaphone':
      return <Megaphone {...props} />;
    case 'TrendingUp':
      return <TrendingUp {...props} />;
    case 'BookOpen':
    default:
      return <BookOpen {...props} />;
  }
}
