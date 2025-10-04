import DashboardComp from "../DashboardComp/DashboardComp";
import { Link } from "react-router-dom";

export default function NotSignedIn() {
  return (
    <DashboardComp>
      <div>
        <h3> You have to sign in to access this page</h3>
        <Link to={"/login"} className="btn primary" > Login </Link>
      </div>
    </DashboardComp>
  );
}
