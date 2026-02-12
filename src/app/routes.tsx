import { createBrowserRouter } from "react-router";
import { Root } from "@/app/components/Root";
import { Home } from "@/app/pages/Home";
import { Menu } from "@/app/pages/Menu";
import { PrivateEvents } from "@/app/pages/PrivateEvents";
import { LunchSpecials } from "@/app/pages/LunchSpecials";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "menu", Component: Menu },
      { path: "private-events", Component: PrivateEvents },
      { path: "lunch-specials", Component: LunchSpecials },
    ],
  },
]);
