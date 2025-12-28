import React from "react";
import { useAuth } from "../../hooks/useAuth";
import useRole from "../../hooks/useRole";
import Loading from "../../components/Loading/Loading";
import Forbidden from "../../components/Forbidden/Forbidden";

const RiderRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const { role, roleLoading } = useRole();
  if (roleLoading || loading || !user) {
    return <Loading></Loading>;
  }
  if (!role === "rider") {
    return <Forbidden></Forbidden>;
  }
  return children;
};

export default RiderRoute;
