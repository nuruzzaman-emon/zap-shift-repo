import React from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../../../hooks/useAuth";
import { Link, useLocation, useNavigate } from "react-router";
import SocialLogin from "../../../components/SocialLogin/SocialLogin";
import Loading from "../../../components/Loading/Loading";

const Login = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { signInUser, loading, setLoading } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleLogin = (data) => {
    signInUser(data.email, data.password)
      .then((result) => {
        console.log(result.user);
        navigate(location?.state || "/");
      })
      .catch((error) => {
        setLoading(false);
        console.log(error);
      });
  };

  if (loading) {
    return <Loading></Loading>;
  }

  return (
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <form className="card-body" onSubmit={handleSubmit(handleLogin)}>
        <fieldset className="fieldset">
          <label className="label text-accent">Email</label>
          <input
            type="email"
            className="input"
            {...register("email", { required: true })}
            placeholder="Email"
          />
          {errors.email?.type === "required" && (
            <p className="text-red-500">Email is required</p>
          )}
          <label className="label">Password</label>
          <input
            type="password"
            className="input text-accent"
            {...register("password", { required: true, minLength: 6 })}
            placeholder="Password"
          />
          {errors.password?.type === "required" && (
            <p className="text-red-500">Password is required </p>
          )}
          {errors.password?.type === "minLength" && (
            <p className="text-red-500">Password Must be 6 characters</p>
          )}
          <div>
            <Link to="/forgotPassword" className="link link-hover">
              Forgot password?
            </Link>
          </div>
          <button className="btn btn-primary mt-4 text-accent">Login</button>
        </fieldset>
        <p className="text-lg font-medium">
          Doesn't have an account?
          <Link state={location.state} to="/register" className="text-blue-500">
            Register
          </Link>{" "}
        </p>
      </form>
      <SocialLogin></SocialLogin>
    </div>
  );
};

export default Login;
