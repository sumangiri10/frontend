import { useEffect } from "react";
import { useForm } from "react-hook-form";

function ProfilePage() {
  const defaultValues = {
    name: "",
    bio: "",
    email: "",
    skills: "React,Node",
    config: {
      mode: "view",
    },
  };

  const methods = useForm({ defaultValues });
  const { watch, reset, setValue, register } = methods;

  useEffect(() => {
    const backendResponse = {
      name: "Suman",
      bio: "this is my bio",
      email: "suman@gmail.com",
      skills: "React,Node",
      config: {
        mode: "view",
      },
    };
    reset(backendResponse);
  }, [reset]);

  const data = watch();

  const OnClickEdit = () => {
    setValue("config.mode", "edit");
  };

  const GoBackButton = () => {
    setValue("config.mode", "view");
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>Profile Page</h1>
        {data?.config?.mode === "view" && (
          <button onClick={OnClickEdit} className="edit-button">
            Edit Profile
          </button>
        )}
      </div>
      {data?.config?.mode === "view" && (
        <div className="profile-view">
          <p>Name: {data?.name}</p>
          <p>Email: {data?.email}</p>
          <p>Bio: {data?.bio}</p>
          <p>Skills: {data?.skills}</p>
        </div>
      )}
      {data?.config?.mode === "edit" && (
        <div className="profile-edit">
          <input
            {...register("name")}
            placeholder="Name"
            className="input-field"
          />
          <input
            {...register("email")}
            placeholder="Email"
            className="input-field"
          />
          <textarea
            {...register("bio")}
            placeholder="Bio"
            className="textarea-field"
          />
          <input
            {...register("skills")}
            placeholder="Skills"
            className="input-field"
          />
          <div className="button-group">
            <button onClick={GoBackButton} className="go-back-button">
              Go Back
            </button>
            <button className="update-button">Update</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProfilePage;
