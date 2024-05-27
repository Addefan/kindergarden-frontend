import { lazy } from "react";

const HomePage = lazy(() => import("@/pages/HomePage.jsx"));
export const HOME = { name: "home", path: "/", component: <HomePage /> };

const MainPage = lazy(() => import("@/pages/MainPage.jsx"));
export const MAIN = { name: "main", path: "/main", component: <MainPage /> };

const LoginPage = lazy(() => import("@/pages/LoginPage.jsx"));
export const LOGIN = { name: "login", path: "/auth/login", component: <LoginPage /> };

const DashboardPage = lazy(() => import("@/pages/DashboardPage.jsx"));
export const DASHBOARD = { name: "dashboard", path: "/dashboard", component: <DashboardPage /> };

const KidPage = lazy(() => import("@/pages/KidPage.jsx"));
export const KID = { name: "kid", path: "/kid/:id", component: <KidPage /> };

// TODO: it may not be used - need to check
const KidsGroupsPage = lazy(() => import("@/pages/KidsGroupsPage.jsx"));
export const KIDS_GROUPS = { name: "kids_groups", path: "/kids/groups", component: <KidsGroupsPage /> };

const EmployeesDashboardPage = lazy(() => import("@/pages/EmployeesDashboardPage.jsx"));
export const EMPLOYEES_DASHBOARD = {
  name: "employees_dashboard",
  path: "/employees/dashboard",
  component: <EmployeesDashboardPage />,
};

const ParentsKidsPage = lazy(() => import("@/pages/ParentsKidsPage.jsx"));
export const PARENTS_KIDS = { name: "parents_kids", path: "/parents/kids", component: <ParentsKidsPage /> };

const ParentsResultsPage = lazy(() => import("@/pages/ParentsResultsPage.jsx"));
export const PARENTS_RESULTS = { name: "parents_results", path: "/parents/results", component: <ParentsResultsPage /> };

const VbmappPage = lazy(() => import("@/pages/VbmappPage.jsx"));
export const VBMAPP = { name: "vbmapp", path: "/kid/:id/vbmapp", component: <VbmappPage /> };

const GroupsPage = lazy(() => import("@/pages/GroupsPage.jsx"));
export const GROUPS = { name: "groups", path: "/groups", component: <GroupsPage /> };

const ProfilePage = lazy(() => import("@/pages/ProfilePage.jsx"));
export const PROFILE = { name: "profile", path: "/profile", component: <ProfilePage /> };

const EditProfilePage = lazy(() => import("@/pages/EditProfilePage.jsx"));
export const PROFILE_EDIT = { name: "editProfile", path: "/profile/edit", component: <EditProfilePage /> };

const ShowHomeworkPage = lazy(() => import("@/pages/ShowHomeworkPage.jsx"));
export const SHOW_HOMEWORK = { name: "show_homework", path: "/groups/homework", component: <ShowHomeworkPage /> };

const EditHomeworkPage = lazy(() => import("@/pages/EditHomeworkPage.jsx"));
export const EDIT_HOMEWORK = { name: "edit_homework", path: "/groups/homework/edit", component: <EditHomeworkPage /> };

const ParentHomeworkPage = lazy(() => import("@/pages/ParentHomeworkPage.jsx"));
export const PARENT_HOMEWORK = {
  name: "parent_homework",
  path: "/parents/kids/homework/:id",
  component: <ParentHomeworkPage />,
};

const ParentsEditPage = lazy(() => import("@/pages/ParentsEditPage.jsx"));
export const PARENTS_EDIT = { name: "parents_edit", path: "/parents/edit", component: <ParentsEditPage /> };

const ChildProfilePage = lazy(() => import("@/pages/ChildProfilePage.jsx"));
export const CHILD_PROFILE = { name: "child_profile", path: "/parents/child", component: <ChildProfilePage /> };

const CoursesPage = lazy(() => import("@/pages/CoursesPage.jsx"));
export const COURSES = { name: "courses", path: "/courses", component: <CoursesPage /> };

const ShowCourseHomeworkPage = lazy(() => import("@/pages/ShowCourseHomeworkPage.jsx"));
export const SHOW_COURSE_HOMEWORK = {
  name: "show_course_homework",
  path: "/courses/homework",
  component: <ShowCourseHomeworkPage />,
};

const EditCourseHomeworkPage = lazy(() => import("@/pages/EditCourseHomeworkPage.jsx"));
export const EDIT_COURSE_HOMEWORK = {
  name: "edit_course_homework",
  path: "/courses/homework/edit",
  component: <EditCourseHomeworkPage />,
};

const DiagnosticsPage = lazy(() => import("@/pages/DiagnosticsPage.jsx"));
export const DIAGNOSTICS = { name: "diagnostics", path: "/diagnostics", component: <DiagnosticsPage /> };

const LessonHistoryPage = lazy(() => import("@/pages/LessonHistoryPage.jsx"));
export const LESSON_HISTORY = { name: "history", path: "/history", component: <LessonHistoryPage /> };

const SchedulePage = lazy(() => import("@/pages/SchedulePage.jsx"));
export const SHOW_SCHEDULE = { name: "show_schedule", path: "/schedule", component: <SchedulePage /> };

const EditLessonPage = lazy(() => import("@/pages/EditLessonPage.jsx"));
export const EDIT_LESSON = { name: "edit_lesson", path: "/schedule/lesson/edit/", component: <EditLessonPage /> };

const ShowLessonPage = lazy(() => import("@/pages/LessonPage.jsx"));
export const SHOW_LESSON = { name: "show_lesson", path: "/schedule/lesson/:id", component: <ShowLessonPage /> };

const EditLessonHomeworkPage = lazy(() => import("@/pages/EditLessonHomeworkPage.jsx"));
export const EDIT_LESSONS_HOMEWORK = {
  name: "edit_lessons_homework",
  path: "/schedule/lesson/homework/:id",
  component: <EditLessonHomeworkPage />,
};

const AnalyticsPage = lazy(() => import("@/pages/AnalyticsPage.jsx"));
export const ANALYTICS = { name: "analytics", path: "/analytics", component: <AnalyticsPage /> };

const ConsultationsDiagnosticsPage = lazy(() => import("@/pages/ConsultationsDiagnosticsPage.jsx"));
export const CONSULTATIONS = {
  name: "consultations",
  path: "/consultations",
  component: <ConsultationsDiagnosticsPage />,
};

const PrimaryDiagnosticsPage = lazy(() => import("@/pages/PrimaryDiagnosticsPage.jsx"));
export const PRIMARY_DIAGNOSTICS = {
  name: "primaryDiagnostics",
  path: "/primaryDiagnostics",
  component: <PrimaryDiagnosticsPage />,
};

const EventsPage = lazy(() => import("@/pages/EventsPage.jsx"));
export const EVENTS = { name: "events", path: "/events", component: <EventsPage /> };

const MenusPage = lazy(() => import("@/pages/MenusPage.jsx"));
export const MENUS = { name: "menus", path: "/menus", component: <MenusPage /> };
