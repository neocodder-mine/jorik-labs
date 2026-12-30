import { projects } from '../data/projects.js';

export function projectStatus(id) {
    const project = projects.find(p => p.id === id);
    return project?.status === 'in-progress' ? '<span class="project-status" lang="en">IN PROGRESS</span>' : '';
}
