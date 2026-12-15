import { Outlet } from "react-router-dom";

const CategoryLayout = () => {
  return (
    <div className="container mx-auto">
      <Outlet />
    </div>
  );
};

export default CategoryLayout;
