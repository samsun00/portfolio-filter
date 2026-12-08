import React from 'react';
import Toolbar from './Toolbar';
import ProjectList from './ProjectList';
import projects from '../data/projects';

class Portfolio extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      selected: 'All',
    };
    this.handleSelectFilter = this.handleSelectFilter.bind(this);
  }

  getFilters() {
    //const categories = projects.map((p) => p.category);
    //return ['All', ...Array.from(new Set(categories))];
    return ['All', 'Websites', 'Flayers', 'Business Cards'];
  }

  getFilteredProjects() {
    const { selected } = this.state;
    if (selected === 'All') return projects;
    return projects.filter((p) => p.category === selected);
  }

  handleSelectFilter(filter) {
    this.setState({ selected: filter });
  }

  render() {
    return (
      <div className="portfolio">
        <Toolbar
          filters={this.getFilters()}
          selected={this.state.selected}
          onSelectFilter={this.handleSelectFilter}
        />
        <ProjectList projects={this.getFilteredProjects()} />
      </div>
    );
  }
}

export default Portfolio;
