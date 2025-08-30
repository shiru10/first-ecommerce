function HeroSection() {
  return (
    <>
      <div className="p-[96px] flex gap-[96px] justify-center items-center bg-[#f1f5f9]">
        <div>
          <h1 className="text-4xl font-[family-name:outfit,sans-serif] text-black uppercase mb-[1rem] font-semibold">
            Discover & Shop <br />
            The Trend
          </h1>
          <p className="mb-[32px] text-gray-600 text-base">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo magni
            minima cupiditate ullam vitae illum
          </p>
            <button className="bg-green-500 px-[24px] py-[8px] rounded-sm text-white text-base hover:bg-green-700 cursor-pointer">Shop Now</button>
        </div>
            <img src="https://easy-peek-shop.vercel.app/img/banner-img-1.jpg" alt="https://easy-peek-shop.vercel.app/img/banner-img-1.jpg" className="rounded-sm"/>
      </div>
    </>
  );
}
export default HeroSection;
