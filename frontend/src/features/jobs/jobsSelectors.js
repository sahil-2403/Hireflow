const selectJobList = (state) => state.jobs.list;

const selectJobDetail = (state) => state.jobs.detail;

const selectJobMatch = (state) => state.jobs.match;

export { selectJobList, selectJobDetail, selectJobMatch };
