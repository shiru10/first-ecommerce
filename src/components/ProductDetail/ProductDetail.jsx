import { FaStar } from "react-icons/fa";

function ProductDetail({ data }) {
  return (
    <div>
      <div className="flex justify-center items-center">
        <div className="flex justify-center items-center gap-[80px] max-w-[1280px] py-[80px]">
          <div>
            <img
              src={data.images}
              alt={data.images}
              style={{ height: "400px", width: "600px" }}
            />
          </div>
          <div>
            <h3 className="text-2xl uppercase text-gray-600 mb-[8px]">
              {data.category}
            </h3>
            <h2 className="text-5xl text-black mb-[16px] font-semibold">
              {data.title}
            </h2>
            <h3 className="text-xl text-black font-semibold mb-[8px] flex items-center gap-[4px]">
              Rating: {data.rating}
              <FaStar />
            </h3>
            <h3 className="text-2xl text-black font-semibold mb-[8px]">
              ${data.price}
            </h3>
            <p className="text-base text-gray-600 mb-[16px]">
              {data.description}
            </p>
            <button className="bg-green-500 px-[24px] py-[8px] rounded-sm text-white text-base hover:bg-green-700 cursor-pointer">
              Add To Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
