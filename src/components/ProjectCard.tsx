import Image from 'next/image';
import { MapPin, Zap, Calendar, Sun } from 'lucide-react';
import type { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
}

const systemTypeLabels: Record<Project['systemType'], string> = {
  'on-grid': 'On-Grid',
  'off-grid': 'Off-Grid',
  hybrid: 'Hybrid',
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const photo = project.images[0];

  return (
    <div className="overflow-hidden rounded-2xl bg-bg-white shadow-md transition-shadow hover:shadow-lg">
      {photo ? (
        <div className="relative h-48">
          <Image
            src={photo}
            alt={`${project.title} — ${project.area}`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      ) : (
        // No photo yet: a deliberate header band with the system size — never a "photo" placeholder.
        <div className="flex items-center gap-3 bg-primary px-5 py-4">
          <Sun className="h-6 w-6 shrink-0 text-secondary" />
          <span className="font-heading text-xl font-bold text-text-inverse">{project.systemSize}</span>
        </div>
      )}

      <div className="p-5">
        <div className="mb-2 inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          {systemTypeLabels[project.systemType]}
        </div>
        <h3 className="font-heading text-base font-bold text-text">{project.title}</h3>
        {project.description && (
          <p className="mt-1 text-sm text-text-light">{project.description}</p>
        )}
        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-text-light">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            {project.area}
          </span>
          <span className="inline-flex items-center gap-1">
            <Zap className="h-3 w-3" />
            {project.systemSize}
          </span>
          {project.date && (
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {new Date(project.date).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
