import { useEffect, useState } from "react";

import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { fetchMyApplications } from "../../features/applications/applicationsThunks";
import { selectMyApplications } from "../../features/applications/applicationsSlice";
import { fetchMyCandidateProfile } from "../../features/candidates/candidatesThunks";
import { selectMyCandidateProfile } from "../../features/candidates/candidatesSlice";

import CandidateDashboardOverview, {
  CandidateAiWorkspaceCard,
} from "../../components/candidate/CandidateDashboardOverview";

import CandidateRecentApplications from "../../components/candidate/CandidateRecentApplications";

import PageHero from "../../components/ui/PageHero";

import useAuth from "../../hooks/useAuth";


const getDisplayName = (user) => {
  return (
    user?.displayName ||
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    user?.firstName ||
    "there"
  );
};

const CandidateDashboardPage = () => {
  const { user } = useAuth();

  const dispatch = useAppDispatch();
  const profileRecord = useAppSelector(selectMyCandidateProfile);
  const applicationsRecord = useAppSelector(selectMyApplications);

  const profileState = {
    status: profileRecord.status,
    profile: profileRecord.data,
    errorMessage: profileRecord.error,
  };

  const applicationsState = {
    status: applicationsRecord.status,
    applicationsData: applicationsRecord.data,
    errorMessage: applicationsRecord.error,
  };

  const [profileLoadAttempt, setProfileLoadAttempt] = useState(0);
  const [applicationsLoadAttempt, setApplicationsLoadAttempt] = useState(0);

  useEffect(() => {
    dispatch(fetchMyCandidateProfile());
  }, [dispatch, profileLoadAttempt]);

  useEffect(() => {
    dispatch(fetchMyApplications({ page: 1, limit: 5 }));
  }, [dispatch, applicationsLoadAttempt]);

  return (
    <div className="grid gap-5">
      <PageHero
        title={`Welcome back, ${getDisplayName(user)}`}
        description="Manage your profile, resume, applications, job recommendations, and AI-assisted preparation from one workspace."
      />

      <CandidateDashboardOverview
        profileState={profileState}
        applicationsState={applicationsState}
        user={user}
        onRetryProfile={() =>
          setProfileLoadAttempt((currentAttempt) => currentAttempt + 1)
        }
        onRetryApplications={() =>
          setApplicationsLoadAttempt((currentAttempt) => currentAttempt + 1)
        }
      />

      <CandidateAiWorkspaceCard profileState={profileState} />

      <CandidateRecentApplications
        status={applicationsState.status}
        applicationsData={applicationsState.applicationsData}
        errorMessage={applicationsState.errorMessage}
        onRetry={() =>
          setApplicationsLoadAttempt((currentAttempt) => currentAttempt + 1)
        }
      />
    </div>
  );
};

export default CandidateDashboardPage;
