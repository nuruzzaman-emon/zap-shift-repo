import React from "react";
import { useAuth } from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";

const AssignedDeliveries = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { data: parcels = [], refetch } = useQuery({
    queryKey: ["parcels", user?.email, "deliveryStatus"],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/parcels/rider?riderEmail=${user?.email}&deliveryStatus=driver_assigned`
      );
      return res.data;
    },
  });
  // console.log(parcels);

  const handleParcelStatusUpdate = (parcel, status) => {
    const statusInfo = {
      deliveryStatus: status,
      riderId: parcel.riderId,
      trackingId: parcel.trackingId,
    };
    let message = status.split("_").join(" ");
    axiosSecure
      .patch(`/parcels/${parcel._id}/status`, statusInfo)
      .then((res) => {
        if (res.data.modifiedCount) {
          refetch();
          Swal.fire({
            title: "Send!",
            text: `Rider Status has been Updated with ${message}`,
            icon: "success",
            timer: 2000,
          });
        }
      });
  };

  const handleRejectParcel = (parcel) => {
    const updateInfo = {
      deliveryStatus: "pickup-pending",
      riderId: parcel.riderId,
    };
    axiosSecure
      .patch(`/parcels/${parcel._id}/status`, updateInfo)
      .then((res) => {
        if (res.data.result.modifiedCount) {
          refetch();
          Swal.fire({
            title: "Send!",
            text: `Rider has  Rejected the offer`,
            icon: "success",
            timer: 2000,
          });
        }
      });
  };

  return (
    <div>
      <h2>Assigned Parcels : {parcels.length}</h2>
      <div className="overflow-x-auto">
        <table className="table table-zebra">
          {/* head */}
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Actions</th>
              <th>Others Actions</th>
            </tr>
          </thead>
          <tbody>
            {parcels.map((parcel, i) => (
              <tr key={parcel._id}>
                <th>{i + 1}</th>
                <td>{parcel.parcelName}</td>
                <td>
                  {parcel.deliveryStatus == "driver_assigned" ? (
                    <>
                      <button
                        onClick={() =>
                          handleParcelStatusUpdate(parcel, "rider_arriving")
                        }
                        className="btn btn-primary ms-2 text-accent"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => handleRejectParcel(parcel)}
                        className="btn btn-warning ms-2 text-accent"
                      >
                        Reject
                      </button>
                    </>
                  ) : (
                    <span className="hover:bg-amber-200 p-2 rounded-xl text-accent font-semibold ">
                      Accepted
                    </span>
                  )}
                </td>
                <td>
                  <>
                    <button
                      onClick={() =>
                        handleParcelStatusUpdate(parcel, "picked_up_parcel")
                      }
                      className="btn btn-primary ms-2 text-accent"
                    >
                      Marked as Picked Up
                    </button>
                    <button
                      onClick={() =>
                        handleParcelStatusUpdate(parcel, "delivered_parcel")
                      }
                      className="btn btn-warning ms-2 text-accent"
                    >
                      Marked as Delivered
                    </button>
                  </>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AssignedDeliveries;
