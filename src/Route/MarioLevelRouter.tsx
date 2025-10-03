import { Route, Routes, useLocation } from "react-router-dom";
import pageList from "../constant/pageList";
import { useEffect } from "react";
import { useAppDispatch } from "../redux/hook";
import { resetAll } from "../redux/reducSlice";

const MarioLevelRouter = () => {
  const location = useLocation();
  const dispatch = useAppDispatch();

  useEffect(() => {
    const isLevelRoute = pageList.some(
      (p) => p.for_leavel && location.pathname.startsWith(p.path)
    );
    if (isLevelRoute) {
      dispatch(resetAll());
    }
  }, [location.pathname, dispatch]);
  return (
    <Routes>
      {pageList.map((item) => (
        <Route path={item.path} element={item.element} />
      ))}
    </Routes>
  );
};

export default MarioLevelRouter;
