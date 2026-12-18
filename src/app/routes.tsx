import { createBrowserRouter } from 'react-router-dom';
import { AppShell } from './AppShell';
import { HomePage } from '../features/home/HomePage';
import { CoursesPage } from '../features/catalog/CoursesPage';
import { CourseDetailPage } from '../features/catalog/CourseDetailPage';
import { PracticePage } from '../features/practice/PracticePage';
import { DesignPage } from '../features/design/DesignPage';
import { PlaceholderPage } from '../features/system/PlaceholderPage';
import { CategoryPage } from '../features/catalog/CategoryPage';

export const router = createBrowserRouter([{ element: <AppShell/>, children: [
  { path: '/', element: <HomePage/> },
  { path: '/courses', element: <CoursesPage/> },
  { path: '/courses/:courseId', element: <CourseDetailPage/> },
  { path: '/grammar', element: <CategoryPage category="grammar"/> },
  { path: '/vocabulary', element: <CategoryPage category="vocabulary"/> },
  { path: '/practice', element: <PracticePage/> },
  { path: '/dictionary', element: <PlaceholderPage titleKey="nav.dictionary"/> },
  { path: '/guides', element: <PlaceholderPage titleKey="nav.blog"/> },
  { path: '/sign-in', element: <PlaceholderPage titleKey="common.signIn"/> },
  { path: '/design', element: <DesignPage/> },
]}]);
