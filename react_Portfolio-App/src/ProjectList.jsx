import React from 'react';

const ProjectList = ({ projects }) => {
  return (
    <div>
      {projects.map((project, index) => (
        <img key={index} src={project.img} alt={project.category} style={{ width: '200px', height: 'auto', margin: '10px' }} />
      ))}
    </div>
  );
};

export default ProjectList;