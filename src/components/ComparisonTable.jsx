import { Check, X } from "lucide-react";
import logo from "../assets/logo.png";
import { data } from "../data/tableInfo";

const ComparisonTable = () => {
  const CheckIcon = () => (
    <div className="flex justify-center">
      <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
        <Check className="w-4 h-4 text-white" strokeWidth={3} />
      </div>
    </div>
  );

  const XIcon = () => (
    <div className="flex justify-center">
      <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
        <X className="w-4 h-4 text-gray-600" strokeWidth={2.5} />
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-4xl mx-auto p-4 ">
      <div className="bg-white rounded-lg overflow-hidden border border-gray-200 shadow-2xl">
        <div className="flex">
          <div className="shrink-0 ">
            <div className="p-4 h-22 md:h-18 border-b border-gray-200 font-semibold text-gray-900 text-lg w-48 md:w-56">
              Information
            </div>
            {data.map((row, index) => (
              <div
                key={index}
                className={`p-4 h-22 md:h-18 text-gray-900 w-48 md:w-56 font-medium ${
                  index !== data.length - 1 ? "border-b border-gray-200" : ""
                }`}
              >
                {row.feature}
              </div>
            ))}
          </div>

          <div className="flex-1 overflow-x-auto">
            <div className="inline-flex min-w-full">
              <div className="flex-1 min-w-[120px]">
                <div className="p-4 h-22 md:h-18 bg-[#7B2C3B] text-white font-semibold text-lg text-center border-b border-gray-200 rounded-t-2xl">
                  <img src={logo} alt="NeoGreens" className="mx-auto" />
                </div>
                {data.map((row, index) => (
                  <div
                    key={index}
                    className={`p-4 h-22 md:h-18 bg-amber-50 ${
                      index !== data.length - 1
                        ? "border-b border-gray-200"
                        : ""
                    }`}
                  >
                    {row.neogreens ? <CheckIcon /> : <XIcon />}
                  </div>
                ))}
              </div>

              <div className="flex-1 min-w-[120px] border-gray-200">
                <div className="p-4 h-22 md:h-18 font-semibold text-gray-900 text-lg text-center border-b border-gray-200">
                  Plant-based
                </div>
                {data.map((row, index) => (
                  <div
                    key={index}
                    className={`p-4 h-22 md:h-18 bg-gray-50 ${
                      index !== data.length - 1
                        ? "border-b border-gray-200"
                        : ""
                    }`}
                  >
                    {row.plantBased ? <CheckIcon /> : <XIcon />}
                  </div>
                ))}
              </div>

              <div className="flex-1 min-w-[120px] border-gray-200">
                <div className="p-4 h-22 md:h-18 font-semibold text-gray-900 text-lg text-center border-b border-gray-200">
                  Animal-based
                </div>
                {data.map((row, index) => (
                  <div
                    key={index}
                    className={`p-4 h-22 md:h-18 bg-gray-50 ${
                      index !== data.length - 1
                        ? "border-b border-gray-200"
                        : ""
                    }`}
                  >
                    {row.animalBased ? <CheckIcon /> : <XIcon />}
                  </div>
                ))}
              </div>

              <div className="flex-1 min-w-[120px] border-gray-200">
                <div className="p-4 h-22 md:h-18 font-semibold text-gray-900 text-lg text-center border-b border-gray-200">
                  Whey
                </div>
                {data.map((row, index) => (
                  <div
                    key={index}
                    className={`p-4 h-22 md:h-18 bg-gray-50 ${
                      index !== data.length - 1
                        ? "border-b border-gray-200"
                        : ""
                    }`}
                  >
                    {row.whey ? <CheckIcon /> : <XIcon />}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonTable;
