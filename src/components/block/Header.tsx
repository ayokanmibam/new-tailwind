import { FaToggleOn } from "react-icons/fa";
export const Header = () => {
  return (
    <div className="w-full bg-gray-800 text-white p-5 flex justify-between items-center gap-4">
      <div className="w-[40%] flex  gap-4 justify-between">AyokanmiBam</div>
                {/* right side bar */}
        <div className="w-[40%] flex  gap-3 justify-between">
                        <div>
                            <ol className="flex gap-4">
                                <li className="hover:text-gray-400 cursor-pointer">Home</li>
                                <li className="hover:text-gray-400 cursor-pointer">About</li>
                                <li className="hover:text-gray-400 cursor-pointer">Contact</li>
                                <li className="hover:text-gray-400 cursor-pointer">Blog</li>
                            </ol>

                        </div>
                        <FaToggleOn className="text-2xl" />
        </div>
        {/* right side bar end here */}
    </div>
  );
}