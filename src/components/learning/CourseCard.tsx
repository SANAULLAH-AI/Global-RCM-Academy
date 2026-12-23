import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { buildCoursePath } from '../../routes/routes';
import type { Course } from '../../types/models';
import { Card } from '../ui/Card';
import { ImageWithFallback } from '../ui/ImageWithFallback';
import { MetaRow } from '../ui/MetaText';
import { ProgressBar } from './ProgressBar';

interface CourseCardProps {
  course: Course;
  progressPercent?: number;
  showImage?: boolean;
}

export function CourseCard({ course, progressPercent, showImage = false }: CourseCardProps) {
  return (
    <Link to={buildCoursePath(course.id)} className="group block h-full">
      <Card
        padding="none"
        interactive
        className="flex h-full flex-col overflow-hidden"
      >
        {showImage && (
          <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#E2E8F0] bg-[#0B1F3A]">
            <ImageWithFallback
              src={course.imageUrl}
              alt={course.imageAlt ?? course.title}
              aspectClass="h-full w-full"
              fallbackTitle={course.title}
              className="transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </div>
        )}
        <div className="flex flex-1 flex-col p-6">
          <MetaRow
            items={[course.jurisdiction, course.level, course.durationLabel]}
            className="mb-3"
          />
          <h3 className="text-lg font-semibold tracking-tight text-[#0B1F3A] group-hover:text-[#0F766E] transition-colors">
            {course.title}
          </h3>
          <p className="mt-2 flex-1 text-sm text-[#475569] leading-relaxed">
            {course.subtitle}
          </p>

          {typeof progressPercent === 'number' && (
            <div className="mt-5">
              <ProgressBar value={progressPercent} label="Progress" />
            </div>
          )}

          <div className="mt-5 pt-4 border-t border-[#F1F5F9] flex items-center justify-between text-xs font-medium text-[#0B1F3A]">
            <span>Open course outline</span>
            <ArrowRight
              className="h-4 w-4 text-[#0F766E] transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </div>
        </div>
      </Card>
    </Link>
  );
}
