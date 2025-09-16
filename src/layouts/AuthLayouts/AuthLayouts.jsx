import { Outlet } from "react-router-dom";

const AuthLayouts = () => {
      return (
            <div>
                  <h2>AuthLayout</h2>
                  <Outlet></Outlet>
                  
            </div>
      );
};

export default AuthLayouts;