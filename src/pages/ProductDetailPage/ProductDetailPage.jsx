import { useEffect, useState } from "react";
import { useParams } from "react-router";
import ProductDetail from "../../components/ProductDetail/ProductDetail";
import Spinner from "../../components/Resuable/Spinner";

function ProductDetailPage() {
  const { id } = useParams();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function api() {
      try {
        setLoading(true);
        const result = await fetch(`https://dummyjson.com/products/${id}`);
        const converted = await result.json();
        setData(converted);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    }
    api();
  }, [id]);

  return <>{loading ? <Spinner /> : <ProductDetail data={data} />}</>;
}
export default ProductDetailPage;
