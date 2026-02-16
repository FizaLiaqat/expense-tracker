import React, {useContext, useState} from "react";
import AuthLayout from "../../components/layout/AuthLayout";
import { useNavigate, Link } from "react-router-dom";
import Input from "../../components/Input/Input";
import ProfilePhotoSelector from "../../components/Input/ProfilePhotoSelector";
import { UserContext } from "../../context/UserContext";


const SignUp = () => {
  const [profilePic, setProfilePic] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const [error, setError] = useState("S");

  const {updateUser} = useContext(UserContext);
  const navigate = useNavigate();

  //Handle SignUp Form Submit
  const handleSignUp = async (e) =>
 {
    e.preventDefault();

    let profileImageUrl = "";
    
    if (!fullName) {
      setError ("Please enter your name");
      return;
    }

    if(!validateEmail(email)) {
      setError ("Please enter a valid email address.");
      return;
    }

      if(!password) {
      setError ("Please enter the password");
      return;
    }

    setError("");

    //signup API Call
   try {

    // Upload image if present
    if (profilePic) {
      const imgUploadRes = await uploadImage(profilePic);
      profileImageUrl = imgUploadRes.imageUrl || "";
    }

  const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
    fullName,
    email,
    password,
    profileImageUrl,
  });
  
  const { token, user } = response.data;

  if (token) {
    localStorage.setItem("token", token);
    updateUser(user);
    navigate("/dashboard");
  }
} catch (error) {
  if (error.response && error.response.data.message) {
    setError(error.response.data.message);
  } else {
    setError("Something went wrong. Please try again.");
  }
}
};

  return (
  <AuthLayout>
    <div className="lg:w-[100%] h-auto md:h-full mt-10 md:mt-0 flex flex-col justify-center">
      <h3 className="text-2xl font-bold text-black pt-20">Create an Account</h3>
      <p className="text-sm text-slate-700 mt-1 mb-6">
        Join us today by entering your details below.
      </p>

     <form onSubmit={handleSignUp}>
  <ProfilePhotoSelector image={profilePic} setImage={setProfilePic} />

  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <Input
      value={fullName}
      onChange={({ target }) => setFullName(target.value)}
      label="Full Name"
      placeholder="Enter your Name"
      type="text"
    />
    <Input
      value={email}
      onChange={({ target }) => setEmail(target.value)}
      label="Email Address"
      placeholder="Enter your Email"
      type="text"
    />
    <div className="col-span-2">
      <Input
        value={password}
        onChange={({ target }) => setPassword(target.value)}
        label="Password"
        placeholder="Min 8 Characters"
        type="password"
      />
    </div>
  </div>

  {/* {error && <p className="text-red-500 text-sm mt-2">{error}</p>} */}

   <button type="submit" className="btn-primary">SignUp</button>

  <p className="text-[13px] text-slate-800 mt-3">
              Already have an account?{" "}
              <Link className="font-medium text-primary underline" to="/Login">
                Login
              </Link>
            </p>
</form>
  
    </div>
  </AuthLayout>
)
}

export default SignUp
