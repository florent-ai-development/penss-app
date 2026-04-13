import { createBrowserRouter } from "react-router";
import Home from "./pages/Home";
import NewEvent from "./pages/NewEvent";
import EventList from "./pages/EventList";
import EventDetail from "./pages/EventDetail";
import ArchivedEvents from "./pages/ArchivedEvents";
import StressEvaluation from "./pages/StressEvaluation";
import Statistics from "./pages/Statistics";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/new-event",
    Component: NewEvent,
  },
  {
    path: "/events",
    Component: EventList,
  },
  {
    path: "/events/:id",
    Component: EventDetail,
  },
  {
    path: "/archived",
    Component: ArchivedEvents,
  },
  {
    path: "/stress",
    Component: StressEvaluation,
  },
  {
    path: "/statistics",
    Component: Statistics,
  },
]);
