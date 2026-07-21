import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-10">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
        {/* Left - Logo and Name */}
        <div className="flex flex-col items-start">
          <img src="/gify.png" alt="Logo" className="w-16 mb-2" />
          <h2 className="text-2xl font-bold">NQBYG</h2>
        </div>

        {/* Middle - Links */}
        <div className="flex flex-col md:flex-row gap-12">
          <div className="grid grid-cols-2 gap-x-12 gap-y-2">
            {/* Column 1 */}
            <a
              href="https://nqbyg.printify.me/"
              className="transition-all hover:no-underline"
              style={{ transition: "all 0.3s", letterSpacing: "0px" }}
              onMouseEnter={(e) => (e.target.style.letterSpacing = "2px")}
              onMouseLeave={(e) => (e.target.style.letterSpacing = "0px")}
            >
              All products
            </a>
            <a
              href="https://nqbyg.printify.me/category/womens-clothing/1"
              className="transition-all hover:no-underline"
              style={{ transition: "all 0.3s", letterSpacing: "0px" }}
              onMouseEnter={(e) => (e.target.style.letterSpacing = "2px")}
              onMouseLeave={(e) => (e.target.style.letterSpacing = "0px")}
            >
              Women
            </a>
            <a
              href="https://nqbyg.printify.me/category/mens-clothing/1"
              className="transition-all hover:no-underline"
              style={{ transition: "all 0.3s", letterSpacing: "0px" }}
              onMouseEnter={(e) => (e.target.style.letterSpacing = "2px")}
              onMouseLeave={(e) => (e.target.style.letterSpacing = "0px")}
            >
              Men
            </a>

            {/* Column 2 */}
            <a
              href="https://nqbyg.printify.me/category/home-and-living/1"
              className="transition-all hover:no-underline"
              style={{ transition: "all 0.3s", letterSpacing: "0px" }}
              onMouseEnter={(e) => (e.target.style.letterSpacing = "2px")}
              onMouseLeave={(e) => (e.target.style.letterSpacing = "0px")}
            >
              Home & Living
            </a>
            <a
              href="https://nqbyg.printify.me/category/accessories/1"
              className="transition-all hover:no-underline"
              style={{ transition: "all 0.3s", letterSpacing: "0px" }}
              onMouseEnter={(e) => (e.target.style.letterSpacing = "2px")}
              onMouseLeave={(e) => (e.target.style.letterSpacing = "0px")}
            >
              Accessories
            </a>
            <a
              href="https://nqbyg.printify.me/category/kids-clothing/1"
              className="transition-all hover:no-underline"
              style={{ transition: "all 0.3s", letterSpacing: "0px" }}
              onMouseEnter={(e) => (e.target.style.letterSpacing = "2px")}
              onMouseLeave={(e) => (e.target.style.letterSpacing = "0px")}
            >
              Kids
            </a>
          </div>

          {/* Separate Links - Policies */}
          <div className="flex flex-col space-y-2">
            <a
              href="https://nqbyg.printify.me/privacy-policy"
              className="transition-all hover:no-underline"
              style={{ transition: "all 0.3s", letterSpacing: "0px" }}
              onMouseEnter={(e) => (e.target.style.letterSpacing = "2px")}
              onMouseLeave={(e) => (e.target.style.letterSpacing = "0px")}
            >
              Privacy Policy
            </a>
            <a
              href="https://nqbyg.printify.me/terms-and-conditions"
              className="transition-all hover:no-underline"
              style={{ transition: "all 0.3s", letterSpacing: "0px" }}
              onMouseEnter={(e) => (e.target.style.letterSpacing = "2px")}
              onMouseLeave={(e) => (e.target.style.letterSpacing = "0px")}
            >
              Terms & Conditions
            </a>
          </div>
        </div>

        {/* Right - Payments and Powered By */}
        <div className="flex flex-col items-center">
          <div className="flex gap-3 mb-4 flex-wrap justify-center">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png"
              alt="Visa"
              className="w-10 h-6 object-contain"
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg"
              alt="MasterCard"
              className="w-10 h-6 object-contain"
            />
            <img
              src="/American.png"
              alt="Amex"
              className="w-10 h-6 object-contain"
            />
            <img
              src="/diners-club.png"
              alt="Diners Club"
              className="w-10 h-6 object-contain"
            />
            <img
              src="/apple-pay-card5428.jpg"
              alt="Apple Pay"
              className="w-6 h-6 object-contain"
            />
            <img
              src="/gpay.png"
              alt="Google Pay"
              className="w-6 h-6 object-contain"
            />
          </div>
          <p className="text-sm">Powered by Printify</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
