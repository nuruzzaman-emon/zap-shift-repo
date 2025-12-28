import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { FaShieldAlt, FaShieldVirus } from "react-icons/fa";
import Swal from "sweetalert2";
import Loading from "../../../components/Loading/Loading";

const UsersManagement = () => {
  const [searchText, setSearchText] = useState("");
  const axiosSecure = useAxiosSecure();
  const {
    isLoading,
    refetch,
    data: users = [],
  } = useQuery({
    queryKey: ["users", searchText],
    queryFn: async () => {
      const res = await axiosSecure.get(`/users?searchText=${searchText}`);
      return res.data;
    },
  });

  const handleAdmin = (user) => {
    if (user.role === "user") {
      const roleInfo = { role: "admin" };
      Swal.fire({
        title: "Confirm Admin Promotion?",
        text: `${user.displayName} will gain full administrative privileges.`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, Proceed",
      }).then((result) => {
        if (result.isConfirmed) {
          axiosSecure
            .patch(`/users/${user?._id}/role`, roleInfo)
            .then((res) => {
              if (res.data.modifiedCount) {
                refetch();
                Swal.fire({
                  title: "Promoted",
                  text: `${user.displayName} marked as an Admin`,
                  icon: "success",
                  timer: 2000,
                });
              }
            });
        }
      });
    }
    if (user.role == "admin") {
      const roleInfo = { role: "user" };
      Swal.fire({
        title: "Change Role to User?",
        text: `${user.displayName} This admin will lose all administrative privileges.`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, Proceed!",
      }).then((result) => {
        if (result.isConfirmed) {
          axiosSecure
            .patch(`/users/${user?._id}/role`, roleInfo)
            .then((res) => {
              if (res.data.modifiedCount) {
                refetch();
                Swal.fire({
                  title: "Demoted",
                  text: "Removed Administrative Rights",
                  icon: "success",
                });
              }
            });
        }
      });
    }
  };

  if (isLoading) {
    return <Loading></Loading>;
  }

  return (
    <div>
      <h2 className="text-4xl font-bold text-accent">
        Users Management : {users.length}
      </h2>

      <div>
        <p>Search Text: {searchText}</p>
        <label className="input">
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input
            onChange={(e) => setSearchText(e.target.value)}
            type="search"
            required
            placeholder="Search"
          />
        </label>
      </div>

      <div className="overflow-x-auto bg-base-100">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>#</th>
              <th>User</th>
              <th>Email</th>
              <th>Role</th>
              <th>Admin Actions</th>
              <th>Others Actions</th>
            </tr>
          </thead>
          <tbody>
            {users?.map((user, index) => (
              <tr key={user._id}>
                <td>{index + 1}</td>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle h-12 w-12">
                        <img
                          src={user.photoURL}
                          alt="Avatar Tailwind CSS Component"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="font-bold">{user.displayName}</div>
                      <div className="text-sm opacity-50">United States</div>
                    </div>
                  </div>
                </td>
                <td>{user.email}</td>
                <td>
                  <p
                    className={`${
                      user.role === "admin"
                        ? "badge badge-success"
                        : user.role === "user"
                        ? "badge badge-warning"
                        : "badge badge-error"
                    } text-white font-medium`}
                  >
                    {user.role}
                  </p>
                </td>
                <td>
                  {user.role === "user" ? (
                    <button onClick={() => handleAdmin(user)} className="btn">
                      <FaShieldAlt />
                    </button>
                  ) : (
                    <button onClick={() => handleAdmin(user)} className="btn">
                      <FaShieldVirus />
                    </button>
                  )}
                </td>
                <th>
                  <button className="btn btn-ghost btn-xs">action</button>
                </th>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UsersManagement;
