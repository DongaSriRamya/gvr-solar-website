
import React from 'react';
import './Projects.css';

const projects = [
  {
    title: 'Residential Rooftop Solar',
    category: 'Residential',
    capacity: 'Project capacity to be updated',
    image:
      'https://images.unsplash.com/photo-1605980776566-0486c3ac7617?auto=format&fit=crop&w=900&q=80',
    description:
      'Rooftop solar installation for a residential property.',
  },
  {
    title: 'Commercial Solar Installation',
    category: 'Commercial',
    capacity: 'Project capacity to be updated',
    image:
      'https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=900&q=80',
    description:
      'Solar power solution designed for a commercial property.',
  },
  {
    title: 'Industrial Solar Project',
    category: 'Industrial',
    capacity: 'Project capacity to be updated',
    image:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80',
    description:
      'Solar installation concept for industrial energy requirements.',
  },
  {
    title: 'Rooftop Solar Panels',
    category: 'Residential',
    capacity: 'Project capacity to be updated',
    image:
      'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=900&q=80',
    description:
      'Solar panels installed on a rooftop to generate clean energy.',
  },
  {
    title: 'Commercial Rooftop System',
    category: 'Commercial',
    capacity: 'Project capacity to be updated',
    image:
      'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=900&q=80',
    description:
      'A rooftop solar system for commercial electricity needs.',
  },
  {
    title: 'Solar Energy Installation',
    category: 'Industrial',
    capacity: 'Project capacity to be updated',
    image:
      'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=900&q=80',
    description:
      'A clean energy installation using solar power technology.',
  },
];

function Projects() {
  return (
    <div className="projects-page">
      <section className="projects-banner">
        <div className="container">
          <span>OUR WORK</span>
          <h1>Our Projects</h1>
          <p>
            Explore solar installation categories and project
            possibilities with GVR Solar Power.
          </p>
        </div>
      </section>

      <section className="projects-section section-padding">
        <div className="container">
          <div className="projects-heading">
            <span>OUR PROJECT PORTFOLIO</span>
            <h2>Solar Solutions Across Different Sectors</h2>
            <p>
              Every solar installation is planned according to the
              property's energy requirements and site conditions.
            </p>
          </div>

          <div className="row g-4">
            {projects.map((project, index) => (
              <div className="col-md-6 col-lg-4" key={index}>
                <div className="project-card">
                  <div className="project-image">
                    <img src={project.image} alt={project.title} />
                    <span>{project.category}</span>
                  </div>

                  <div className="project-content">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="project-capacity">
                      <i className="fas fa-solar-panel"></i>
                      {project.capacity}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="projects-disclaimer">
            Note: These are illustrative examples. Actual GVR Solar
            project photographs, locations and capacities will be
            added after verification.
          </p>
        </div>
      </section>

      <section className="projects-cta">
        <div className="container">
          <h2>Planning Your Solar Project?</h2>
          <p>
            Let us understand your requirements and help you explore
            a suitable solar solution.
          </p>
          <a href="/contact" className="projects-cta-btn">
            Discuss Your Project
            <i className="fas fa-arrow-right"></i>
          </a>
        </div>
      </section>
    </div>
  );
}

export default Projects;
