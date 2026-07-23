import { FaBookReader } from "react-icons/fa";

const DashBoard = () => {
  return (
    <div className="w-full h-screen overflow-y-scroll bg-lmsfontend-primary_color divide-y-8 p-2">
      <h1 className="text-2xl text-center font-bold text-lmsfontend-tersiary_color">
        Dashbord
      </h1>
      <div className="grid grid-cols-3 gap-4 pt-4">
        <div className="bg-lmsfontend-secondary_color h-52 rounded-md shadow-md flex flex-col items-center justify-center text-lmsfontend-forth_color ">
          <h1 className="font-bold text-2xl">Number of Course</h1>
          <div className="flex flex-col items-center justify-center">
            <h1 className="font-bold text-2xl text-lmsfontend-tersiary_color">
              8
            </h1>
            <FaBookReader className="size-24 text-lmsfontend-tersiary_color" />
          </div>
        </div>
        <div className="bg-lmsfontend-secondary_color h-52 rounded-md shadow-md"></div>
        <div className="bg-lmsfontend-secondary_color h-52 rounded-md shadow-md"></div>
      </div>
    </div>
  );
};

export default DashBoard;
