import { useEffect } from "react";

import { useAppDispatch } from "../../app/hooks";
import { bootstrapAuth } from "./authThunks";

const AuthBootstrap = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(bootstrapAuth());
  }, [dispatch]);

  return null;
};

export default AuthBootstrap;
