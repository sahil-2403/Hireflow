import { useNavigate } from "react-router-dom";

import { useAppDispatch } from "../app/hooks";
import { logoutFromServer } from "../features/auth/authThunks";

import useAuth from "./useAuth";

const useLogout = () => {
  const navigate = useNavigate();

  const dispatch = useAppDispatch();

  const logoutUser = async ({ logoutFromAllDevices = false } = {}) => {
    const result = await dispatch(
      logoutFromServer({ logoutFromAllDevices }),
    ).unwrap();

    /*
     * Local authentication state is cleared only
     * after the server successfully revokes the
     * requested session or sessions.
     *
     * Errors are intentionally allowed to propagate
     * to the confirmation dialog.
     */
    navigate("/login", {
      replace: true,
      state: {
        message: logoutFromAllDevices
          ? "You have been logged out from all devices."
          : "You have been logged out successfully.",
      },
    });

    return result;
  };

  return {
    logoutUser,
  };
};

export default useLogout;
