import React from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../../../hooks/useAuth";
import { Link, useLocation, useNavigate } from "react-router";
import SocialLogin from "../../../components/SocialLogin/SocialLogin";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import axios from "axios";
import Loading from "../../../components/Loading/Loading";

const Register = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { registerUser, userProfileUpdate, loading } = useAuth();

  const handleRegistration = (data) => {
    const profileImg = data.photo[0];
    registerUser(data.email, data.password)
      .then(() => {
        console.log("registered");
        //store the img
        const formData = new FormData();
        formData.append("image", profileImg);

        //get the url
        const image_Api_Url = `https://api.imgbb.com/1/upload?key=${
          import.meta.env.VITE_IMAGE_HOST_KEY
        }`;

        axios
          .post(image_Api_Url, formData)
          .then((result) => {
            const photoURL = result.data.data.url;

            //save user in Database
            const userInfo = {
              email: data.email,
              displayName: data.name,
              photoURL: photoURL,
            };

            axiosSecure.post("/users", userInfo).then((result) => {
              if (result.data.insertedId) {
                console.log("user created in the Database");
              }
            });
            // update profile
            const userProfile = {
              displayName: data.name,
              photoURL: photoURL,
            };

            userProfileUpdate(userProfile).then(() => {
              console.log("profile uodated");
              navigate(location?.state || "/");
            });
          })
          .catch((error) => {
            console.log(error);
          });
      })
      .catch((err) => console.log(err));
  };

  if (loading) {
    return <Loading></Loading>;
  }

  return (
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl ">
      <form className="card-body " onSubmit={handleSubmit(handleRegistration)}>
        <fieldset className="fieldset">
          <label className="label text-accent">Name</label>
          <input
            type="text"
            className="input w-full"
            placeholder="Your Name"
            {...register("name", { required: true })}
          />
          {errors.name?.type === "required" && (
            <p className="text-red-500">Name is required</p>
          )}
          <label className="label text-accent">Photo</label>

          <input
            type="file"
            className="file-input w-full"
            placeholder="Your Photo"
            {...register("photo", { required: true })}
          />
          {errors.photo?.type === "required" && (
            <p className="text-red-500">Photo is required</p>
          )}
          <label className="label text-accent">Email</label>
          <input
            type="email"
            className="input w-full"
            placeholder="Email"
            {...register("email", { required: true })}
          />
          {errors.email?.type === "required" && (
            <p className="text-red-500">Email is required</p>
          )}
          <label className="label text-accent">Password</label>
          <input
            type="password"
            className="input w-full"
            placeholder="Password"
            {...register("password", {
              required: true,
              minLength: 6,
              pattern: /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/,
            })}
          />
          {errors.password?.type === "required" && (
            <p className="text-red-500">Password is required</p>
          )}
          {errors.password?.type === "minLength" && (
            <p className="text-red-500">Password must be 6 characters</p>
          )}
          {errors.password?.type === "pattern" && (
            <p className="text-red-500">
              Password must have at least one uppercase letter, one lowercase
              letter, one digit, and one special character
            </p>
          )}
          <button className="btn btn-primary mt-4 text-accent">Register</button>
        </fieldset>
        <p className="text-lg font-medium">
          Already have an account?
          <Link state={location.state} to="/login" className="text-blue-500">
            Login
          </Link>
        </p>
      </form>
      <SocialLogin></SocialLogin>
    </div>
  );
};

export default Register;
