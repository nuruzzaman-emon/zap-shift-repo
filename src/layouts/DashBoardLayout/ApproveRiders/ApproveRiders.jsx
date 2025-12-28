import { useQuery } from "@tanstack/react-query";
import React from "react";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { FaTrashAlt } from "react-icons/fa";
import { IoPersonAddSharp, IoPersonRemoveSharp } from "react-icons/io5";
import Swal from "sweetalert2";
import Loading from "../../../components/Loading/Loading";

const ApproveRiders = () => {
  const axiosSecure = useAxiosSecure();
  const {
    isLoading,
    refetch,
    data: riders = [],
  } = useQuery({
    queryKey: ["riders", "pending"],
    queryFn: async () => {
      const res = await axiosSecure.get("/riders");
      return res.data;
    },
  });

  const updateRiderStatus = (rider, status) => {
    const updateData = { status: status, email: rider.riderEmail };
    axiosSecure.patch(`/riders/${rider._id}`, updateData).then((res) => {
      if (res.data.modifiedCount) {
        refetch();
        Swal.fire({
          title: "Send!",
          text: `Rider has been ${status}`,
          icon: "success",
          timer: 2000,
        });
      }
    });
  };

  const approveRider = (rider) => {
    updateRiderStatus(rider, "approved");
  };

  const rejectRider = (rider) => {
    updateRiderStatus(rider, "rejected");
  };

  if (isLoading) {
    return <Loading></Loading>;
  }

  return (
    <div>
      <h2 className="text-4xl font-bold text-accent">
        Approve Riders : {riders.length}
      </h2>
      <div className="overflow-x-auto">
        <table className="table table-zebra">
          {/* head */}
          <thead>
            <tr>
              <th></th>
              <th>User</th>
              <th>Email</th>
              <th>District</th>
              <th>Application Status</th>
              <th>Work Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {/* row 1 */}
            {riders.map((rider, index) => (
              <tr key={rider._id}>
                <th>{index + 1}</th>
                <td>{rider.riderName}</td>
                <td>{rider.rideremail}</td>
                <td>{rider.riderDistrict}</td>
                <td>
                  <p
                    className={`${
                      rider.status === "approved"
                        ? "badge badge-success"
                        : rider.status === "rejected"
                        ? "badge badge-error"
                        : "badge badge-warning"
                    }`}
                  >
                    {rider.status}
                  </p>
                </td>
                <td>{rider.workStatus}</td>
                <td>
                  <button onClick={() => approveRider(rider)} className="btn">
                    <IoPersonAddSharp />
                  </button>
                  <button
                    onClick={() => rejectRider(rider)}
                    className="btn mx-2"
                  >
                    <IoPersonRemoveSharp />
                  </button>
                  <button className="btn">
                    <FaTrashAlt />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ApproveRiders;
