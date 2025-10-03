import type { ReactNode } from "react";
import Home from "../Modules/Home/View/Home";
import Level from "../Modules/Levels/View/Level";
import Leavel1 from "../Components/Level1";
import Level2 from "../Components/Level2";
import Level3 from "../Components/Level3";

export interface IList {
  id: string;
  title: string;
  path: string;
  element: ReactNode;
  for_leavel: boolean;
}

const pageList: IList[] = [
  {
    id: "home",
    title: "Home",
    path: "/",
    element: <Home />,
    for_leavel: false,
  },
  {
    id: "level",
    title: "Level",
    path: "/level",
    element: <Level />,
    for_leavel: false,
  },
  {
    id: "level1",
    title: "Level 1",
    path: "/level1",
    element: <Leavel1 />,
    for_leavel: true,
  },
  {
    id: "level2",
    title: "Level 2",
    path: "/level2",
    element: <Level2 />,
    for_leavel: true,
  },
  {
    id: "level3",
    title: "Level 3",
    path: "/level3",
    element: <Level3 />,
    for_leavel: true,
  },
];

export default pageList;
