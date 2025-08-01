import { Routes, Route, Navigate } from "react-router-dom";

/* Constant */
import URL from "../constants/url";

/* Page */
import Home from "../pages/Home";

const RootRoutes = () => {
  return (
    <>
      {/* Header 같은 레이아웃 */}
      <header />
      <main>
        <Routes>
          <Route path={URL.HOME} element={<Home />} />
          <Route path="*" element={<Navigate to={URL.HOME} />} />
        </Routes>
      </main>
      {/* Footer 같은 레이아웃 */}
      <footer />
    </>
  );
};
export default RootRoutes;
