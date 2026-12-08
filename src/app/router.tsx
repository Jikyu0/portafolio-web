import { createBrowserRouter } from 'react-router'
import { HomePage } from '../features/home/HomePage'
import { ProjectPage } from '../features/projects/ProjectPage'
import { RootLayout } from '../shared/layout/RootLayout'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'work/:slug', element: <ProjectPage /> },
    ],
  },
])
