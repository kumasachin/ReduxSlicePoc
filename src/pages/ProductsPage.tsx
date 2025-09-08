import React from "react";
import { useAppSelector, useAppDispatch } from "../store/hooks";
import { setProducts, addProduct, removeProduct } from "../store/productsSlice";
import { useForm } from "react-hook-form";

export default function ProductsPage() {
  const products = useAppSelector((state) => state.products.items) as {
    id: string;
    name: string;
    price: number;
  }[];
  const dispatch = useAppDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<{ name: string; price: string }>();

  const onSubmit = (data: { name: string; price: string }) => {
    dispatch(
      addProduct({
        id: Date.now().toString(), // Better ID generation
        name: data.name,
        price: Number(data.price),
      })
    );
    reset();
  };

  const handleRemoveProduct = (productId: string) => {
    dispatch(removeProduct(productId));
  };

  return (
    <div className="form-container">
      <h2>Product Management</h2>
      <div className="form-card">
        <h3>Add New Product</h3>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label className="form-label">Product Name:</label>
            <input
              {...register("name", { required: "Product name is required" })}
              className="form-input"
              placeholder="Enter product name..."
            />
            {errors.name && (
              <div className="error-message">{errors.name.message}</div>
            )}
          </div>
          <div className="form-group">
            <label className="form-label">Price (USD):</label>
            <input
              {...register("price", {
                required: "Price is required",
                pattern: {
                  value: /^\d+(\.\d{1,2})?$/,
                  message: "Please enter a valid price (e.g., 19.99)",
                },
                min: {
                  value: 0.01,
                  message: "Price must be greater than 0",
                },
              })}
              className="form-input"
              type="number"
              step="0.01"
              placeholder="0.00"
            />
            {errors.price && (
              <div className="error-message">{errors.price.message}</div>
            )}
          </div>
          <button type="submit" className="form-button">
            Add Product
          </button>
        </form>
      </div>

      {products.length > 0 && (
        <div className="products-section">
          <h3>Product Inventory ({products.length} items)</h3>
          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-info">
                  <h4 className="product-name">{product.name}</h4>
                  <div className="product-price">
                    ${product.price.toFixed(2)}
                  </div>
                </div>
                <button
                  onClick={() => handleRemoveProduct(product.id)}
                  className="remove-product-btn"
                  title="Remove this product"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          <button
            onClick={() => dispatch(setProducts([]))}
            className="form-button danger"
            style={{ marginTop: "1rem" }}
          >
            Clear All Products
          </button>
        </div>
      )}

      {products.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">No Products</div>
          <h3>No Products Yet</h3>
          <p>Add your first product using the form above!</p>
        </div>
      )}
    </div>
  );
}
