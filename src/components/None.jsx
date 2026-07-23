import React from 'react'

const 
{isFormOpen && (
        <div className="shadow-lmsShadow w-[28rem] h-[32rem] p-1 flex flex-col items-center gap-2  rounded-md">
          <span className="text-center flex flex-col items-center">
            <img src="/images/sign_up.PNG" alt="" className="w-20" />
            <h2 className="text-xl font-semibold">SIGN UP</h2>
          </span>
          <div className="flex flex-col items-center justify-center gap-3 h-[20rem]">
            <span className="flex items-center shadow-second_shadow rounded-md">
              <img src="/images/name.PNG" alt="" className="w-10 px-1" />
              <div className="inputDiv">
                <input
                  type="text"
                  placeholder=" "
                  required
                  onChange={(event) => setOTP(event.target.value)}
                />
                <span>Otp</span>
              </div>
            </span>
            <span className="flex items-center shadow-second_shadow rounded-md">
              <img src="/images/name.PNG" alt="" className="w-10 px-1" />
              <div className="inputDiv">
                <input
                  type="text"
                  placeholder=" "
                  required
                  onChange={(event) => setPassword(event.target.value)}
                />
                <span>Password</span>
              </div>
            </span>
            <span className="flex items-center shadow-second_shadow rounded-md">
              <img src="/images/password.PNG" alt="" className="w-10 px-1" />
              <div className="inputDiv">
                <input
                  type="password"
                  placeholder=" "
                  required
                  onChange={(event) => setConfirmPassword(event.target.value)}
                />
                <span>Confirm Password</span>
              </div>
            </span>
          </div>
          <span className="ml-10 relative">
            <div className="bg-black flex items-center">
              <img src="/images/submit_icon.PNG" alt="" className="w-10 px-1" />
              <button
                className="bg-yellow-300 p-1"
                //   onClick={handleFromSubmit}
              >
                Submit
              </button>
            </div>
          </span>
          <span className="text-center ">
            Already have an Account?
            <span className="text-green-600">Sign In</span>
          </span>
          {isLoading && (
            <div className="loader-container">
              <RotatingLines color="#333" height={50} width={50} />
            </div>
          )}
        </div>
      )} = () => {
  return (
    <div>
        {isFormOpen && (
        <div className="shadow-lmsShadow w-[28rem] h-[32rem] p-1 flex flex-col items-center gap-2  rounded-md">
          <span className="text-center flex flex-col items-center">
            <img src="/images/sign_up.PNG" alt="" className="w-20" />
            <h2 className="text-xl font-semibold">SIGN UP</h2>
          </span>
          <div className="flex flex-col items-center justify-center gap-3 h-[20rem]">
            <span className="flex items-center shadow-second_shadow rounded-md">
              <img src="/images/name.PNG" alt="" className="w-10 px-1" />
              <div className="inputDiv">
                <input
                  type="text"
                  placeholder=" "
                  required
                  onChange={(event) => setOTP(event.target.value)}
                />
                <span>Otp</span>
              </div>
            </span>
            <span className="flex items-center shadow-second_shadow rounded-md">
              <img src="/images/name.PNG" alt="" className="w-10 px-1" />
              <div className="inputDiv">
                <input
                  type="text"
                  placeholder=" "
                  required
                  onChange={(event) => setPassword(event.target.value)}
                />
                <span>Password</span>
              </div>
            </span>
            <span className="flex items-center shadow-second_shadow rounded-md">
              <img src="/images/password.PNG" alt="" className="w-10 px-1" />
              <div className="inputDiv">
                <input
                  type="password"
                  placeholder=" "
                  required
                  onChange={(event) => setConfirmPassword(event.target.value)}
                />
                <span>Confirm Password</span>
              </div>
            </span>
          </div>
          <span className="ml-10 relative">
            <div className="bg-black flex items-center">
              <img src="/images/submit_icon.PNG" alt="" className="w-10 px-1" />
              <button
                className="bg-yellow-300 p-1"
                //   onClick={handleFromSubmit}
              >
                Submit
              </button>
            </div>
          </span>
          <span className="text-center ">
            Already have an Account?
            <span className="text-green-600">Sign In</span>
          </span>
          {isLoading && (
            <div className="loader-container">
              <RotatingLines color="#333" height={50} width={50} />
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default 
{isFormOpen && (
        <div className="shadow-lmsShadow w-[28rem] h-[32rem] p-1 flex flex-col items-center gap-2  rounded-md">
          <span className="text-center flex flex-col items-center">
            <img src="/images/sign_up.PNG" alt="" className="w-20" />
            <h2 className="text-xl font-semibold">SIGN UP</h2>
          </span>
          <div className="flex flex-col items-center justify-center gap-3 h-[20rem]">
            <span className="flex items-center shadow-second_shadow rounded-md">
              <img src="/images/name.PNG" alt="" className="w-10 px-1" />
              <div className="inputDiv">
                <input
                  type="text"
                  placeholder=" "
                  required
                  onChange={(event) => setOTP(event.target.value)}
                />
                <span>Otp</span>
              </div>
            </span>
            <span className="flex items-center shadow-second_shadow rounded-md">
              <img src="/images/name.PNG" alt="" className="w-10 px-1" />
              <div className="inputDiv">
                <input
                  type="text"
                  placeholder=" "
                  required
                  onChange={(event) => setPassword(event.target.value)}
                />
                <span>Password</span>
              </div>
            </span>
            <span className="flex items-center shadow-second_shadow rounded-md">
              <img src="/images/password.PNG" alt="" className="w-10 px-1" />
              <div className="inputDiv">
                <input
                  type="password"
                  placeholder=" "
                  required
                  onChange={(event) => setConfirmPassword(event.target.value)}
                />
                <span>Confirm Password</span>
              </div>
            </span>
          </div>
          <span className="ml-10 relative">
            <div className="bg-black flex items-center">
              <img src="/images/submit_icon.PNG" alt="" className="w-10 px-1" />
              <button
                className="bg-yellow-300 p-1"
                //   onClick={handleFromSubmit}
              >
                Submit
              </button>
            </div>
          </span>
          <span className="text-center ">
            Already have an Account?
            <span className="text-green-600">Sign In</span>
          </span>
          {isLoading && (
            <div className="loader-container">
              <RotatingLines color="#333" height={50} width={50} />
            </div>
          )}
        </div>
      )}