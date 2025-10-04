import { useAuth } from "../../context/AuthContext";
import "./Profile.scss";

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="profile_root">
      <h3 className="title"> Your profile</h3>
      <div className="info">
        {Object.entries(user).map(([key, val]) => (
          <p className="subtitle">
            <b> {key}: </b> {val}{" "}
          </p>
        ))}
      </div>
    </div>
  );
}
