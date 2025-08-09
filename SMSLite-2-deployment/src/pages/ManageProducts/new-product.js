import { useState, useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SingleCard } from "../../layouts";
import { baseAxios } from "../../utils/config.js";
import { ProductForm } from "../../components/products/product-form.js";
import notify from "devextreme/ui/notify";
import { useNavigate } from "react-router-dom";

export default function NewProduct() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const formData = useRef({});

  const { search } = useLocation();
  const queryParams = new URLSearchParams(search);
  const productId = parseInt(queryParams.get("productId"), 10);
  const [currImage, setCurrImage] = useState();

  const [brands, setBrands] = useState([]);
  const [manufacturers, setManufacturers] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        let resProductPromise = undefined;

        if (productId) {
          resProductPromise = baseAxios.get(`/products/getById/${productId}`);
        }

        const resBrandsPromise = baseAxios.get(`/products/brands/all`);
        const resManufacturersPromsie = baseAxios.get(
          `/products/manufacturers/all`
        );
        const resCategoriesPromise = baseAxios.get(`/products/categories/all`);

        const resBrands = await resBrandsPromise;
        setBrands(resBrands.data);
        const resManufacturers = await resManufacturersPromsie;
        setManufacturers(resManufacturers.data);
        const resCategories = await resCategoriesPromise;
        setCategories(resCategories.data);

        if (resProductPromise) {
          const resProduct = await resProductPromise;
          const product = resProduct.data;

          if (resProduct.data.product_image) {
            setCurrImage(resProduct.data.product_image);
          }

          const initialFormData = {
            name: product.product_name,
            manufacturerId: product.manufacturer_id,
            brandId: product.brand_id,
            barcode: product.product_upc_code,
            categoryId: product.category_id,
            ozSize: product.product_container_size,
            price: product.product_cost,
            msrp: product.product_msrp,
            productImage: product.product_image,
            isRetailProduct: product.is_retail,
            imageDeleted: false,
          };
          formData.current = initialFormData;
        }
      } catch (error) {
        console.error("Error fetching services: ", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const productData = formData.current;
    try {
      if (
        (!productData.name && !productData.isRetailProduct) ||
        !productData.manufacturerId ||
        !productData.brandId ||
        !productData.barcode ||
        !productData.ozSize ||
        productData.ozSize <= 0 ||
        !productData.price ||
        productData.price <= 0
      ) {
        notify("All data is required!", "Error", 3000);
        return;
      }
      if (productData.isRetailProduct && !productData.msrp) {
        notify("MSRP is required for retail products!", "Error", 3000);
        return;
      }

      const payload = new FormData();

      const data = {
        name: productData.name,
        manufacturerId: productData.manufacturerId,
        brandId: productData.brandId,
        barcode: productData.barcode,
        categoryId: productData.categoryId,
        ozSize: productData.ozSize,
        price: productData.price,
        msrp: productData.msrp,
        imageDeleted: productData.imageDeleted,
        productImage: null,
        isRetailProduct: productData.isRetailProduct || false,
      };

      if (
        typeof productData.productImage == typeof "" ||
        productData.productImage == null
      ) {
        data.productImage = productData.productImage;
      } else {
        payload.append("productImage", productData.productImage?.[0]);
      }
      payload.append("data", JSON.stringify(data));

      if (productId) {
        await baseAxios.put(`product/${productId}`, payload);
      } else {
        await baseAxios.post(`product`, payload);
      }
      navigate(-1);
    } catch (e) {
      setLoading(false);
      if (e?.data?.error) {
        notify(e.data.error, "Error", 3000);
      } else {
        notify("Error saving product.", "Error", 3000);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ cursor: loading ? "progress" : "default" }}>
      <SingleCard title={productId ? "Edit Product" : "Add Product"}>
        <form className={"edit-service-form"} onSubmit={handleSubmit}>
          <ProductForm
            currImage={currImage}
            loading={loading}
            setLoading={setLoading}
            formData={formData}
            isEdit={!!productId}
            manufacturers={manufacturers}
            setManufacturers={setManufacturers}
            categories={categories}
            setCategories={setCategories}
            brands={brands}
            setBrands={setBrands}
          />
        </form>
      </SingleCard>
    </div>
  );
}
