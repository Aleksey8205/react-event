import React from 'react';

const Toolbar = ({ filters, selected, onSelectFilter }) => {
  return (
    <div>
      {filters.map((filter, index) => (
        <button
          key={index}
          onClick={() => onSelectFilter(filter)}
          style={{ backgroundColor: selected === filter ? 'lightblue' : 'white' }}
        >
          {filter}
        </button>
      ))}
    </div>
  );
};

export default Toolbar;