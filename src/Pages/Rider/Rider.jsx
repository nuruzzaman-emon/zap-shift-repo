import React from "react";
import riderImg from "../../assets/agent-pending.png";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { useAuth } from "../../hooks/useAuth";
import { useLoaderData, useNavigate } from "react-router";
import { useForm, useWatch } from "react-hook-form";
import Swal from "sweetalert2";

const Rider = () => {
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
  const riderRegion = useWatch({ control, name: "riderRegion" });

  const districtsByRegion = (region) => {
    const regionDistricts = serviceCenters.filter((c) => c.region === region);
    const districts = regionDistricts.map((d) => d.district);
    return districts;
  };

  const handleRiderApplication = (data) => {
    console.log(data);
    axiosSecure.post("/riders", data).then((res) => {
      console.log(res);
      Swal.fire({
        title: "Send!",
        text: "Rider request sent successfully",
        icon: "success",
        timer: 2000,
      });
    });
  };

  return (
    <div className="flex pt-8">
      <div className="flex-1">
        {/* title */}
        <div className="text-left">
          <h2 className="text-4xl font-bold text-accent">Be a Rider</h2>
          <p className="font-medium text-info my-2">
            Enjoy fast, reliable parcel delivery with real-time tracking and
            zero hassle. From personal packages to business shipments — we
            deliver on time, every time.
          </p>
        </div>
        {/* form */}
        <div>
          <div className="text-left">
            <form onSubmit={handleSubmit(handleRiderApplication)}>
              <h2 className="text-3xl font-bold my-4">
                Tell us about yourself
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Rider details */}
                <div>
                  <h2 className="text-2xl font-bold my-4">Rider Details</h2>

                  {/* rider name */}
                  <fieldset className="fieldset">
                    <label className="label font-bold text-base">
                      Your Name
                    </label>
                    <input
                      type="text"
                      className="input w-full"
                      {...register("riderName")}
                      placeholder=" name"
                      defaultValue={user?.displayName}
                    />
                  </fieldset>

                  {/* rider email */}
                  <fieldset className="fieldset">
                    <label className="label font-bold text-base">
                      Your Email
                    </label>
                    <input
                      type="email"
                      className="input w-full"
                      {...register("riderEmail")}
                      placeholder=" email"
                      defaultValue={user?.email}
                    />
                  </fieldset>

                  {/* Rider driving License Number */}
                  <fieldset className="fieldset">
                    <label className="label font-bold text-base">
                      Driving License Number
                    </label>
                    <input
                      type="number"
                      className="input w-full"
                      {...register("riderDrivingLicense")}
                      placeholder=" DrivingLicense"
                    />
                  </fieldset>

                  {/*  PhoneNumber*/}
                  <fieldset className="fieldset">
                    <label className="label font-bold text-base">
                      Bike Brand Model
                    </label>
                    <input
                      type="text"
                      className="input w-full"
                      {...register("bikeBrandModel")}
                      placeholder=" Bike Brand Model "
                    />
                  </fieldset>

                  {/* Bike Info */}

                  <fieldset className="fieldset">
                    <label className="label font-bold text-base">
                      Bike Registration Number
                    </label>
                    <input
                      type="number"
                      className="input w-full"
                      {...register("bikeRegistrationNumber")}
                      placeholder=" Bike Registration Number"
                    />
                  </fieldset>
                </div>
                <div>
                  {/*  Region */}
                  <fieldset className="fieldset">
                    <legend className="fieldset-legend"> Your Region</legend>
                    <select
                      defaultValue="Pick a region"
                      {...register("riderRegion")}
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

                  {/*  District */}
                  <fieldset className="fieldset">
                    <legend className="fieldset-legend">Your District</legend>
                    <select
                      defaultValue="Pick a district"
                      {...register("riderDistrict")}
                      className="select w-full"
                    >
                      <option disabled={true}>Pick a District</option>
                      {districtsByRegion(riderRegion).map((d, i) => (
                        <option key={i} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                    <span className="label">Optional</span>
                  </fieldset>
                  {/*  PhoneNumber*/}
                  <fieldset className="fieldset">
                    <label className="label font-bold text-base">
                      Phone Number
                    </label>
                    <input
                      type="number"
                      className="input w-full"
                      {...register("riderPhoneNumber")}
                      placeholder=" PhoneNumber"
                    />
                  </fieldset>

                  <fieldset className="fieldset">
                    <label className="label font-bold text-base">
                      Tell Us About Yourself
                    </label>
                    <textarea
                      className="textarea w-full"
                      {...register("aboutRider")}
                      placeholder="Tell Us About Yourself"
                      cols="30"
                      rows="6"
                    ></textarea>
                  </fieldset>
                </div>
              </div>
              <input
                type="submit"
                className="btn btn-primary text-accent"
                value="Submit"
              />
            </form>
          </div>
        </div>
      </div>
      {/* img */}
      <div className="flex-1">
        <img src={riderImg} alt="" />
      </div>
    </div>
  );
};

export default Rider;
