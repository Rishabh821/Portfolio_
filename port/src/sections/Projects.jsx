import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';

const Projects = () => {
  return (
    <>
      <section className="py-24 md:py-48 px-6 md:px-12 max-w-[1600px] mx-auto" id="projects">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-8">
          <div className="space-y-4">
            <span className="text-xs font-bold tracking-[0.3em] text-secondary/60 uppercase">Engineering Archive</span>
            <h2 className="text-6xl font-bold font-headline text-white tracking-tighter">
              Selected <span className="font-light italic text-zinc-500">Works</span>
            </h2>
          </div>
          <div className="hidden lg:block h-[1px] flex-1 mx-20 bg-white/5" />
        </div>

        <div className="space-y-12">
          {/* Mapping through project data */}
          {projects.map((project) => (
            <div key={project.id}>
              {project.type === 'featured' ? (
                <ProjectCard project={project} />
              ) : null}
            </div>
          ))}

          {/* Grid for standard projects */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.filter(p => p.type === 'standard').map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>
      <div className="thin-separator" />
    </>
  );
};

export default Projects;
