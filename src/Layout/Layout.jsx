import { Outlet } from "react-router-dom";

export default function Layout( {children}) {
  return (
    <>
      <div className="container min-h-[69vh] pb-10 pt-20">
      <Outlet>{children}
      </Outlet>
      </div>
    </>
  );
}
 