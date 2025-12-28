import React from "react";
import { useForm, useWatch } from "react-hook-form";
import { useLoaderData, useNavigate } from "react-router";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { useAuth } from "../../hooks/useAuth";

const SendParcel = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    control,
    //formState: { errors },
  } = useForm();

  const serviceCenters = useLoaderData();
  const regionDuplicate = serviceCenters.map((c) => c.region);
  const regions = [...new Set(regionDuplicate)];
  const senderRegion = useWatch({ control, name: "senderRegion" });
  const receiverRegion = useWatch({ control, name: "receiverRegion" });
  //   console.log(regions);

  const districtsByRegion = (region) => {
    const regionDistricts = serviceCenters.filter((c) => c.region === region);
    const districts = regionDistricts.map((d) => d.district);
    return districts;
  };

  const handleSendParcel = (data) => {
    // console.log(data);
    const isDocument = data.parcelType === "document";
    const isSameDistrict = data.senderDistrict === data.receiverDistrict;
    const parcelWeight = parseFloat(data.parcelWeight);
    let cost = 0;
    if (isDocument) {
      cost = isSameDistrict ? 60 : 80;
    } else {
      if (parcelWeight <= 3) {
        cost = isSameDistrict ? 110 : 150;
      } else {
        const minCharge = isSameDistrict ? 110 : 150;
        const extraWeight = parcelWeight - 3;
        const extraCharge = isSameDistrict
          ? extraWeight * 40
          : extraWeight * 40 + 40;
        cost = minCharge + extraCharge;
      }
    }
    data.cost = cost;
    Swal.fire({
      title: "Agree With The Cost",
      text: `You Will Be Charged with ${cost} taka`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: " I Agree",
    }).then((result) => {
      if (result.isConfirmed) {
        //save parcel data to dataBase
        axiosSecure.post("/parcels", data).then((res) => {
          if (res.data.insertedId) {
            navigate("/dashboard/my-parcels");
            // Swal.fire({
            //   title: "Send!",
            //   text: "Your Request has been sent",
            //   icon: "success",
            // });
          }
        });
      }
    });
    console.log(cost);
  };
  return (
    <div className="text-left">
      <h2 className="text-5xl font-bold text-accent my-4">Send A Parcel</h2>
      <form onSubmit={handleSubmit(handleSendParcel)}>
        <h2 className="text-3xl font-bold my-4">Enter your parcel details</h2>
        {/* parcel type */}
        <div>
          <label className="label mr-8">
            <input
              type="radio"
              {...register("parcelType")}
              value="document"
              className="radio"
              defaultChecked
            />
            Document
          </label>
          <label className="label ">
            <input
              type="radio"
              {...register("parcelType")}
              value="non-document"
              className="radio"
            />
            Non- Document
          </label>
        </div>
        {/* parcel info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 my-8">
          <fieldset className="fieldset">
            <label className="label ">Parcel Name</label>
            <input
              type="text"
              className="input w-full"
              {...register("parcelName")}
              placeholder="parcel name"
            />
          </fieldset>
          <fieldset className="fieldset">
            <label className="label ">Parcel Weight</label>
            <input
              type="number"
              className="input w-full"
              {...register("parcelWeight")}
              placeholder="parcel weight"
            />
          </fieldset>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Sender details */}
          <div>
            <h2 className="text-2xl font-bold my-4">Sender Details</h2>

            {/* Sender name */}
            <fieldset className="fieldset">
              <label className="label font-bold text-base">Sender Name</label>
              <input
                type="text"
                className="input w-full"
                {...register("senderName")}
                placeholder="Sender name"
                defaultValue={user?.displayName}
              />
            </fieldset>

            {/* sender email */}
            <fieldset className="fieldset">
              <label className="label font-bold text-base">Sender Email</label>
              <input
                type="email"
                className="input w-full"
                {...register("senderEmail")}
                placeholder="Sender email"
                defaultValue={user?.email}
              />
            </fieldset>

            {/* Sender address */}
            <fieldset className="fieldset">
              <label className="label font-bold text-base">
                Sender Address
              </label>
              <input
                type="text"
                className="input w-full"
                {...register("senderAddress")}
                placeholder="Sender address"
              />
            </fieldset>

            {/* Sender PhoneNumber*/}
            <fieldset className="fieldset">
              <label className="label font-bold text-base">
                Sender Phone Number
              </label>
              <input
                type="number"
                className="input w-full"
                {...register("senderPhoneNumber")}
                placeholder="Sender PhoneNumber"
              />
            </fieldset>

            {/* Sender Region */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Sender Region</legend>
              <select
                defaultValue="Pick a region"
                {...register("senderRegion")}
                className="select w-full"
              >
                <option disabled={true}>Pick a region</option>
                {regions.map((r, i) => (
                  <option key={i} value={r}>
                    {r}
                  </option>
                ))}
              </select>
              <span className="label">Optional</span>
            </fieldset>

            {/* Sender District */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Sender District</legend>
              <select
                defaultValue="Pick a district"
                {...register("senderDistrict")}
                className="select w-full"
              >
                <option disabled={true}>Pick a District</option>
                {districtsByRegion(senderRegion).map((d, i) => (
                  <option key={i} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              <span className="label">Optional</span>
            </fieldset>

            {/* Pickup Instruction */}
            <fieldset className="fieldset">
              <label className="label font-bold text-base">
                Pickup Instruction
              </label>
              <textarea
                className="textarea w-full"
                {...register("pickupInstruction")}
                placeholder="Pickup Instruction"
                cols="30"
                rows="6"
              ></textarea>
            </fieldset>
          </div>

          {/* Receiver details */}
          <div>
            <h2 className="text-2xl font-bold my-4">Receiver Details</h2>
            {/* Receiver name */}
            <fieldset className="fieldset">
              <label className="label font-bold text-base">Receiver Name</label>
              <input
                type="text"
                className="input w-full"
                {...register("receiverName")}
                placeholder="Receiver name"
              />
            </fieldset>

            {/* Receiver email */}
            <fieldset className="fieldset">
              <label className="label font-bold text-base">
                Receiver Email
              </label>
              <input
                type="email"
                className="input w-full"
                {...register("receiverEmail")}
                placeholder="Receiver emial"
              />
            </fieldset>

            {/* Receiver address */}
            <fieldset className="fieldset">
              <label className="label font-bold text-base">
                Receiver Address
              </label>
              <input
                type="text"
                className="input w-full"
                {...register("receiverAddress")}
                placeholder="Receiver address"
              />
            </fieldset>

            {/* Receiver PhoneNumber*/}
            <fieldset className="fieldset">
              <label className="label font-bold text-base">
                Receiver Phone Number
              </label>
              <input
                type="number"
                className="input w-full"
                {...register("receiverPhoneNumber")}
                placeholder="Receiver PhoneNumber"
              />
            </fieldset>

            {/* Receiver Region */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Receiver Region</legend>
              <select
                defaultValue="Pick a region"
                {...register("receiverRegion")}
                className="select w-full"
              >
                <option disabled={true}>Pick a region</option>
                {regions.map((r, i) => (
                  <option key={i} value={r}>
                    {r}
                  </option>
                ))}
              </select>
              <span className="label">Optional</span>
            </fieldset>
            {/* Receiver District */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Receiver District</legend>
              <select
                defaultValue="Pick a district"
                {...register("receiverDistrict")}
                className="select w-full"
              >
                <option disabled={true}>Pick a District</option>
                {districtsByRegion(receiverRegion).map((d, i) => (
                  <option key={i} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              <span className="label">Optional</span>
            </fieldset>

            {/* Delivery Instruction */}
            <fieldset className="fieldset">
              <label className="label font-bold text-base">
                Delivery Instruction
              </label>
              <textarea
                className="textarea w-full"
                {...register("deliveryInstruction")}
                placeholder="Delivery Instruction"
                cols="30"
                rows="6"
              ></textarea>
            </fieldset>
          </div>
        </div>
        <input
          type="submit"
          className="btn btn-primary text-accent"
          value="Send Parcel"
        />
      </form>
    </div>
  );
};

export default SendParcel;
