import { useState } from "react";
import { X, ArrowRight } from "lucide-react";

function Banner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div id="banner" className="bg-slate-900 w-full flex">
      <div className="container">
        <div className="flex items-center justify-between py-4">
          {/* banner logo */}
          <picture>
            <img src="/images/home/banner_logo.png" alt="" />
          </picture>
          {/* banner offer text */}
          <div className="text-grey_00 flex items-center gap-2">
            <span className="body_small_500">Up to</span>
            <span className="text-warning_500 display_04">59%</span>
            <span className="body_xl_600">O FF</span>
          </div>
          {/* banner shop now button */}
          <div>
            <button className="flex gap-x-2 items-center cursor-pointer px-6 bg-warning_500 text-grey_900 heading_07 border-2 border-warning_500 rounded-sm hover:bg-transparent hover:text-grey_00 transition-colors duration-200">
              SHOP NOW
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
      {/* remove banner button */}
      <div
        id="remove-banner"
        className="justify-self-end self-center p-2 bg-grey_800 rounded-sm me-6 cursor-pointer"
        onClick={() => setVisible(false)}
      >
        <span className="text-grey_00">
          <X />
        </span>
      </div>
    </div>
  );
}

export default Banner;
