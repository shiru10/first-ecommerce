import { MdShoppingCart } from "react-icons/md";
function Navbar(){
    return(
        <>
        <div className="flex justify-center items-center py-[20px]">
            <div className="flex justify-between items-center w-[1280px]">
                <img src="https://easy-peek-shop.vercel.app/img/trendhub-icon.png" alt="https://easy-peek-shop.vercel.app/img/trendhub-icon.png" style={{height:'40px', width:'60px'}}/>
                <nav>
                    <ul className="flex gap-[20px]">
                        <li className="text-xl text-black font-medium">Home</li>
                        <li className="text-xl text-black font-medium">Product</li>
                        <li className="text-xl text-black font-medium">About</li>
                        <li className="text-xl text-black font-medium">Contact</li>
                    </ul>
                </nav>
                <MdShoppingCart style={{height:'25px', width:'25px'}} className="cursor-pointer"/>
            </div>
        </div>
        </>
    )
}
export default Navbar;