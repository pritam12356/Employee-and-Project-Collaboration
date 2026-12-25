import loginImage from "../../assets/login-image.png";

function LeftPanel1() {
  return (
    <div className="hidden md:flex md:w-1/2 min-h-screen bg-[#090818] items-center justify-center overflow-hidden px-6 lg:px-10">
      <img
        src={loginImage}
        alt="Login"
        className="w-full max-w-[320px] lg:max-w-[420px] xl:max-w-[520px] h-auto object-contain"
      />
    </div>
  );
}

export default LeftPanel1;