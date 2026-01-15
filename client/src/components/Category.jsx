import React from "react";
import { categories } from "../assets/assets";
import { useNavigate } from "react-router-dom";

function Catagory() {
  const navigate = useNavigate();
  return (
    <div className="mt-16">
      <p className="text-2xl md:text-3xl font-medium">Categories</p>
      <div className=" my-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-4 items-center justify-center">
        {categories.map((category, index) => {
          return (
            <div
              key={index}
              style={{ backgroundColor: category.bgColor }}
              onClick={() => {
                navigate(
                  `/products/${category.path.toLowerCase()}`,
                  scrollTo(0, 0)
                );
              }}
              className={`group cursor-pointer py-5 px-3 rounded-lg gap-2 flex flex-col items-center justify-center`}
            >
              <img
                src={category.image}
                alt=""
                className="max-w-28 transition group-hover:scale-110"
              />
              <p className="text-sm font-medium">{category.text}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Catagory;
