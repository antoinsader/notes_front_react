import { Navigate } from "react-router-dom";

import { LOCAL_STORAGE_KEYS } from "../../config";
import { useCachedState } from "../../context/CacheContext";
import { useAuth } from "../../context/AuthContext";
import TextInput from "../../components/Inputs/TextInput";

import "./Login.scss";
import { useState } from "react";
import Button from "../../components/Button/Button";
import toast from "react-hot-toast";
import { postRequest } from "../../api/requests";
import { FiCopy } from "react-icons/fi";

export default function Login() {
  const { user, setUser } = useAuth();
  const [user_code, set_user_code] = useCachedState(
    LOCAL_STORAGE_KEYS.logged_in_code,
    ""
  );
  const [login_loading, set_login_loading] = useState(false);
  const [user_code_error, set_user_code_error] = useState();

  const [new_code, set_new_code] = useState("");
  const [new_code_error, set_new_code_error] = useState();
  const [new_code_loading, set_new_code_loading] = useState();

  if (user) return <Navigate to="/" replace />;

  const copy_code = ()=>{
    navigator.clipboard.writeText(new_code).then(() => {
      toast.success("Code copied to clipboard")
    })
  }
  const generateNewCode = async () => {
    set_new_code_loading(true);
    set_new_code_error();

    try {
      const new_code_log = await postRequest({
        route: "auth/new_code",
        body: {
          code: user_code,
        },
      });
      set_new_code(new_code_log.code);
      set_user_code(new_code_log.code);
    } catch (ex) {
      toast.error(ex.msg || ex);
      set_new_code_error(ex.msg || ex);
      console.error("Error generating new code : ", ex);
    } finally {
      set_new_code_loading(false);
    }
  };
  const login = async () => {
    set_login_loading(true);
    set_user_code_error();

    try {
      const user_log = await postRequest({
        route: "auth/login",
        body: {
          code: user_code,
        },
      });
      setUser({ ...user_log, token: null });
      localStorage.setItem(LOCAL_STORAGE_KEYS.token, user_log.token);
    } catch (ex) {
      const msg = ex.response.data.msg || 'Error';
      toast.error(msg);
      set_user_code_error(msg);
      console.error("Error logging in : ", ex);
    } finally {
      set_login_loading(false);
    }
  };

  return (
    <div className="login_page_root">
      <div className="login_card">
        <h1 className="title"> Welcome back </h1>
        <p className="subtitle">Sign in to continue</p>
        <TextInput
          label="Code"
          value={user_code}
          onChange={set_user_code}
          error={user_code_error}
        />
        <Button onClick={login} loading={login_loading}>
          Login
        </Button>
        <p>
          {new_code_loading && <span className="spinner"> </span>} If you want a
          new code, please press{" "}
          <span
            className="link_text"
            onClick={new_code_loading ? () => {} : () => generateNewCode()}
          >
            here
          </span>{" "}
        </p>
        {new_code && (
          <>
           <p> Your new code is:  </p> 
          <div className="new_code">

           {new_code.split("").map(char => (
            <span className="new_code_char"> {char} </span>
           ))}
           <span className="new_code_char copy"  onClick={copy_code}> <FiCopy /> </span>
          </div>
          </>
        )}
        {new_code_error && <p className="error_note"> {new_code_error} </p>}
      </div>
    </div>
  );
}
