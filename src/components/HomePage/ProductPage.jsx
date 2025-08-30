import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

function ProductPage() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    async function api() {
      try {
        const result = await fetch("https://dummyjson.com/products");
        const converted = await result.json();
        setData(converted.products);
      } catch (err) {
        console.log(err);
      }
    }
    api();
  }, []);
  console.log(data);
  return (
    <>
      <div className="p-[96px]">
        <div className="flex justify-between items-center">
          <h2 className="text-black text-4xl  font-bold font-[family-name:outfit,sans-serif]">
            Product Page
          </h2>
          <input
            type="text"
            placeholder="Enter the product title"
            className="border border-gray-200 rounded-sm p-[12px]"
          />
        </div>
        <div className="grid grid-cols-4 gap-[20px]">
          {data.map((element) => (
            <div
              key={element.id}
              className="flex flex-col justify-between "
              style={{ boxShadow: " rgba(99, 99, 99, 0.2) 0px 2px 8px 0px" }}
              onClick={() => navigate(`/productdetail/${element.id}`)}
            >
              <div className="p-4">
                <div className="h-[300px] w-full flex items-center justify-center">
                  <img
                    src={element.images}
                    className="h-full w-full mb-[8px] hover:scale-[1.10] transition-transform duration-300"
                  />
                </div>
                <h3 className="text-gray-400 text-base mb-[4px]">
                  {element.category}
                </h3>
                <h3 className="text-gray-900 text-xl font-bold mb-[4px]">
                  {element.title}
                </h3>
                <h3 className="text-black text-xl mb-[8px] font-medium font-[family-name:outfit,sans-serif]">
                  ${element.price}
                </h3>
                <buttton className="bg-green-500 px-[24px] py-[8px] rounded-sm text-white text-base flex justify-center hover:bg-green-700 cursor-pointer">
                  Add to cart
                </buttton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
export default ProductPage;
