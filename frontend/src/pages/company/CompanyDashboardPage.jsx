import { useEffect, useState } from "react";

import {
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  Inbox,
  Layers3,
  LockKeyhole,
  MapPin,
  UserCheck,
  Users,
  UserX,
} from "lucide-react";

import { Link } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "../../app/hooks";
import {
  fetchCompanyHiringFunnel,
  fetchCompanyOverview,
  fetchCompanyTopApplicants,
  fetchCompanyTopJobs,
} from "../../features/analytics/analyticsThunks";
import {
  selectCompanyHiringFunnel,
  selectCompanyOverview,
  selectCompanyTopApplicants,
  selectCompanyTopJobs,
} from "../../features/analytics/analyticsSlice";

import CompanyMetricCard from "../../components/company/CompanyMetricCard";
import CompanySetupRequired from "../../components/company/CompanySetupRequired";
import HiringFunnelCard from "../../components/company/HiringFunnelCard";
import RecentApplicationsCard from "../../components/company/RecentApplicationsCard";
import TopApplicantsByJobCard from "../../components/company/TopApplicantsByJobCard";
import TopJobsCard from "../../components/company/TopJobsCard";

import CompanyLogo from "../../components/common/CompanyLogo";

import {
  CompanyMetricsSkeleton,
  CompanyWorkspaceSkeleton,
  RecentApplicationsSkeleton,
} from "../../components/loading/CompanyDashboardSkeletons";

import Button from "../../components/ui/Button";

import { Card, CardBody } from "../../components/ui/Card";

import PageHero from "../../components/ui/PageHero";
import SectionError from "../../components/ui/SectionError";

import { ROLES } from "../../features/auth/auth.constants";

import useAuth from "../../hooks/useAuth";

import isCompanyProfileMissingError from "../../utils/isCompanyProfileMissingError";

const CompanyWorkspaceCard = ({ company, canManageCompany = false }) => {
  if (!company) {
    return null;
  }

  const companyDetails = [company.industry, company.headquarters].filter(
    Boolean,
  );

  return (
    <Card>
      <CardBody>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <CompanyLogo
              company={company}
              size="lg"
              fallbackClassName="bg-blue-600 font-semibold text-white"
            />

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <Building2
                  className="h-4 w-4 shrink-0 text-blue-600"
                  aria-hidden="true"
                />

                <p className="text-xs font-medium text-blue-600">
                  Company workspace
                </p>
              </div>

              <h2 className="mt-1 wrap-break-word text-lg font-semibold leading-7 text-slate-950">
                {company.name}
              </h2>

              {companyDetails.length > 0 && (
                <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm leading-5 text-slate-500">
                  {company.industry && <span>{company.industry}</span>}

                  {company.industry && company.headquarters && (
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                  )}

                  {company.headquarters && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />

                      {company.headquarters}
                    </span>
                  )}
                </p>
              )}
            </div>
          </div>

          {canManageCompany && (
            <Button
              as={Link}
              to="/company/profile"
              variant="secondary"
              size="sm"
              className="w-full sm:w-auto"
            >
              Edit company
            </Button>
          )}
        </div>
      </CardBody>
    </Card>
  );
};

const CompanyDashboardPage = () => {
  const { user } = useAuth();

  const dispatch = useAppDispatch();

  const overviewRecord = useAppSelector(selectCompanyOverview);
  const funnelRecord = useAppSelector(selectCompanyHiringFunnel);
  const topJobsRecord = useAppSelector(selectCompanyTopJobs);
  const topApplicantsRecord = useAppSelector(selectCompanyTopApplicants);

  const isOverviewCompanyMissing = isCompanyProfileMissingError(
    overviewRecord.error,
  );

  const overviewState = {
    status: isOverviewCompanyMissing ? "company-missing" : overviewRecord.status,
    data: overviewRecord.data,
    errorMessage: overviewRecord.error?.message || "",
  };

  const funnelState = {
    status: funnelRecord.status,
    data: funnelRecord.data,
    errorMessage: funnelRecord.error?.message || "",
  };

  const topJobsState = {
    status: topJobsRecord.status,
    jobs: topJobsRecord.data || [],
    errorMessage: topJobsRecord.error?.message || "",
  };

  const topApplicantsState = {
    status: topApplicantsRecord.status,
    applicants: topApplicantsRecord.data || [],
    errorMessage: topApplicantsRecord.error?.message || "",
  };

  const [overviewAttempt, setOverviewAttempt] = useState(0);
  const [funnelAttempt, setFunnelAttempt] = useState(0);
  const [topJobsAttempt, setTopJobsAttempt] = useState(0);
  const [topApplicantsAttempt, setTopApplicantsAttempt] = useState(0);

  useEffect(() => {
    dispatch(fetchCompanyOverview());
  }, [dispatch, overviewAttempt]);

  useEffect(() => {
    dispatch(fetchCompanyHiringFunnel());
  }, [dispatch, funnelAttempt]);

  useEffect(() => {
    dispatch(fetchCompanyTopJobs({ limit: 5 }));
  }, [dispatch, topJobsAttempt]);

  useEffect(() => {
    dispatch(fetchCompanyTopApplicants({ limit: 5 }));
  }, [dispatch, topApplicantsAttempt]);

  const overview = overviewState.data;

  const company = overview?.company;

  const canManageCompany = user?.role === ROLES.OWNER;

  const jobs = overview?.jobs ?? {
    totalJobs: 0,
    openJobs: 0,
    closedJobs: 0,
  };

  const applications = overview?.applications ?? {
    totalApplications: 0,
    uniqueCandidates: 0,
    hiredCandidates: 0,
    rejectedApplications: 0,
  };

  const activeRecruiters = overview?.recruiters?.activeRecruiters ?? 0;

  const recentApplications = overview?.recentApplications ?? [];

  const primaryMetrics = [
    {
      label: "Open jobs",
      value: jobs.openJobs,
      helperText: "Currently accepting applications",
      icon: BriefcaseBusiness,
      tone: "blue",
    },
    {
      label: "Total applications",
      value: applications.totalApplications,
      helperText: "Applications received",
      icon: Inbox,
      tone: "slate",
    },
    {
      label: "Unique candidates",
      value: applications.uniqueCandidates,
      helperText: "Different candidates who applied",
      icon: Users,
      tone: "blue",
    },
    {
      label: "Hired candidates",
      value: applications.hiredCandidates,
      helperText: "Applications marked as hired",
      icon: UserCheck,
      tone: "emerald",
    },
  ];

  const secondaryMetrics = [
    {
      label: "Total jobs",
      value: jobs.totalJobs,
      icon: Layers3,
      tone: "blue",
    },
    {
      label: "Closed jobs",
      value: jobs.closedJobs,
      icon: LockKeyhole,
      tone: "slate",
    },
    {
      label: "Rejected",
      value: applications.rejectedApplications,
      icon: UserX,
      tone: "red",
    },
    {
      label: "Active recruiters",
      value: activeRecruiters,
      icon: BadgeCheck,
      tone: "amber",
    },
  ];

  const isCompanyMissing = overviewState.status === "company-missing";

  return (
    <div className="grid gap-5">
      <PageHero
        title="Overview of your hiring activity"
        description="Track jobs, applications, candidates, and hiring progress from one place."
      />

      {isCompanyMissing ? (
        <CompanySetupRequired description="Create your company profile before using dashboard, job, application, and recruiter tools." />
      ) : (
        <>
          {overviewState.status === "loading" && (
            <>
              <CompanyWorkspaceSkeleton />

              <CompanyMetricsSkeleton />
            </>
          )}

          {overviewState.status === "error" && (
            <SectionError
              title="Could not load dashboard overview"
              message={overviewState.errorMessage}
              onRetry={() =>
                setOverviewAttempt((currentAttempt) => currentAttempt + 1)
              }
            />
          )}

          {overviewState.status === "success" && (
            <>
              <CompanyWorkspaceCard
                company={company}
                canManageCompany={canManageCompany}
              />

              <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
                  {primaryMetrics.map((metric) => (
                    <CompanyMetricCard key={metric.label} {...metric} />
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
                  {secondaryMetrics.map((metric) => (
                    <CompanyMetricCard key={metric.label} {...metric} compact />
                  ))}
                </div>
              </div>
            </>
          )}

          <div className="grid gap-5 xl:grid-cols-2">
            <HiringFunnelCard
              status={funnelState.status}
              funnelData={funnelState.data}
              errorMessage={funnelState.errorMessage}
              onRetry={() =>
                setFunnelAttempt((currentAttempt) => currentAttempt + 1)
              }
            />

            <TopJobsCard
              status={topJobsState.status}
              jobs={topJobsState.jobs}
              errorMessage={topJobsState.errorMessage}
              onRetry={() =>
                setTopJobsAttempt((currentAttempt) => currentAttempt + 1)
              }
            />
          </div>

          <TopApplicantsByJobCard
            status={topApplicantsState.status}
            applicants={topApplicantsState.applicants}
            errorMessage={topApplicantsState.errorMessage}
            onRetry={() =>
              setTopApplicantsAttempt((currentAttempt) => currentAttempt + 1)
            }
          />

          {overviewState.status === "loading" && <RecentApplicationsSkeleton />}

          {overviewState.status === "success" && (
            <RecentApplicationsCard applications={recentApplications} />
          )}
        </>
      )}
    </div>
  );
};

export default CompanyDashboardPage;
