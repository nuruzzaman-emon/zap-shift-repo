import React from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router";

const ForgotPassword = () => {
  const { register, handleSubmit } = useForm();
  const { forgotPassword } = useAuth();
  const navigate = useNavigate();

  const handleFoegotPassword = (data) => {
    console.log(data);
    forgotPassword(data.email).then(() => {
      alert("go to your email and reset password");
      navigate("/login");
    });
  };
  return (
    <div className="w-full md:max-w-md shadow-2xl mx-auto mt-12">
      <div className="card-body">
        <form onSubmit={handleSubmit(handleFoegotPassword)}>
          <fieldset className="fieldset">
            <label className="label text-accent">Email</label>
            <input
              type="email"
              className="input"
              {...register("email", { required: true })}
              placeholder="your email"
            />
            <button className="btn btn-primary text-accent max-w-[200px] ">
              {" "}
              Send
            </button>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
