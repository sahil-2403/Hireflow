import { useEffect, useState } from "react";

import { useAppDispatch, useAppSelector } from "../../app/hooks";
import {
  fetchMyApplications,
  fetchMyApplicationSummary,
} from "../../features/applications/applicationsThunks";
import {
  selectMyApplications,
  selectMyApplicationSummary,
} from "../../features/applications/applicationsSlice";

import CandidateApplicationsList from "../../components/candidate/CandidateApplicationsList";
import CandidateApplicationsSummary from "../../components/candidate/CandidateApplicationsSummary";

import PageHero from "../../components/ui/PageHero";


const APPLICATION_STATUS_OPTIONS = [
  {
    label: "All statuses",
    value: "",
  },
  {
    label: "Applied",
    value: "applied",
  },
  {
    label: "Screening",
    value: "screening",
  },
  {
    label: "Interview",
    value: "interview",
  },
  {
    label: "Offer",
    value: "offer",
  },
  {
    label: "Hired",
    value: "hired",
  },
  {
    label: "Rejected",
    value: "rejected",
  },
];

const CandidateApplicationsPage = () => {
  const dispatch = useAppDispatch();
  const listRecord = useAppSelector(selectMyApplications);
  const summaryRecord = useAppSelector(selectMyApplicationSummary);

  const listState = {
    status: listRecord.status,
    applicationsData: listRecord.data,
    errorMessage: listRecord.error,
    successfulQuery: listRecord.successfulQuery,
  };

  const summaryState = {
    status: summaryRecord.status,
    summary: summaryRecord.data,
    errorMessage: summaryRecord.error,
  };

  const [selectedStatus, setSelectedStatus] = useState("");
  const [page, setPage] = useState(1);
  const [listLoadAttempt, setListLoadAttempt] = useState(0);
  const [summaryLoadAttempt, setSummaryLoadAttempt] = useState(0);

  useEffect(() => {
    const params = { page, limit: 10 };

    if (selectedStatus) {
      params.status = selectedStatus;
    }

    dispatch(fetchMyApplications(params));
  }, [dispatch, page, selectedStatus, listLoadAttempt]);

  useEffect(() => {
    dispatch(fetchMyApplicationSummary());
  }, [dispatch, summaryLoadAttempt]);

  const handleStatusChange = (nextStatus) => {
    setSelectedStatus(nextStatus);
    setPage(1);
  };

  const handlePreviousPage = () => {
    const displayedPage = listState.applicationsData?.pagination?.page ?? page;

    setPage(Math.max(displayedPage - 1, 1));
  };

  const handleNextPage = () => {
    const displayedPage = listState.applicationsData?.pagination?.page ?? page;

    setPage(displayedPage + 1);
  };

  return (
    <div className="grid gap-5">
      <PageHero
        title="My applications"
        description="Track submitted jobs, review current statuses, and open the original job details from one workspace."
      />

      <CandidateApplicationsSummary
        status={summaryState.status}
        summary={summaryState.summary}
        errorMessage={summaryState.errorMessage}
        onRetry={() =>
          setSummaryLoadAttempt((currentAttempt) => currentAttempt + 1)
        }
      />

      <CandidateApplicationsList
        status={listState.status}
        applicationsData={listState.applicationsData}
        errorMessage={listState.errorMessage}
        selectedStatus={selectedStatus}
        successfulQuery={listState.successfulQuery}
        statusOptions={APPLICATION_STATUS_OPTIONS}
        onStatusChange={handleStatusChange}
        onRetry={() =>
          setListLoadAttempt((currentAttempt) => currentAttempt + 1)
        }
        onPreviousPage={handlePreviousPage}
        onNextPage={handleNextPage}
      />
    </div>
  );
};

export default CandidateApplicationsPage;
