"use client";

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { gettingAllStores } from "@/store/slices/userSlice";
import { getAllProductsByUserId } from "@/store/slices/productSlice";
import { addOrderForStore } from "@/store/slices/orderSlice";
import Navbar from "@/components/layout/navbar";
import Sidebar from "@/components/admin-dashboard/sidebar/sidebar";
import { toast } from "react-hot-toast";

export default function StoresPage() {
  const stores = useSelector((state) => state.user.stores);
  const products = useSelector((state) => state.product.ownedProducts);
  console.log(products, "products from sell page!");
  const [selectedStore, setSelectedStore] = useState(null);
  const [quantities, setQuantities] = useState({});
  const [selectedProducts, setSelectedProducts] = useState(new Set());
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(gettingAllStores({ setLoading }));
    dispatch(getAllProductsByUserId({ setLoading }));
  }, []);

  const handleStoreSelect = (storeId) => {
    setSelectedStore(storeId);
    setSelectedProducts(new Set());
  };

  const increaseQuantity = (productId) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1,
    }));
  };

  const decreaseQuantity = (productId) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: Math.max(0, (prev[productId] || 0) - 1),
    }));
  };

  const toggleProductSelection = (productId) => {
    setSelectedProducts((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(productId)) {
        newSet.delete(productId);
      } else {
        newSet.add(productId);
      }
      return newSet;
    });
  };

  const placeOrder = async () => {
    if (!selectedStore) {
      toast.error("Please select a store first.", { duration: 2000 });
      return;
    }
    console.log(selectedStore, "selectedStore");

    const store = stores.find((s) => s.id === selectedStore);
    console.log(store, "store");

    if (selectedProducts.size === 0) {
      toast.error("Please select at least one product.", { duration: 2000 });
      return;
    }

    // Prepare order data
    const orderItems = Array.from(selectedProducts)
      .map((productId) => {
        const product = products.find((p) => p.id === productId);
        return {
          productId,
          quantity: quantities[productId] || 0,
          price: product?.price || 0,
        };
      })
      .filter((item) => item.quantity > 0); // Only include products with quantity > 0

    if (orderItems.length === 0) {
      toast.error("Please set quantity for at least one selected product.", {
        duration: 2000,
      });
      return;
    }

    const totalAmount = orderItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const formData = {
      addressId: store.addresses[0].id,
      orderItems: orderItems,
      deliveryMethod: 1,
      totalAmount: totalAmount,
      status: "PENDING",
      userId: store.id,
    };

    await dispatch(addOrderForStore({ formData, setLoading })).unwrap();

    console.log("Order Data to Send:", formData);
  };

  return (
    <div className="w-full">
      <Navbar />
      {loading && (
        <div className="fixed top-0 left-0 w-screen h-screen flex justify-center items-center z-50 bg-black/50">
          <div className="flex flex-col items-center justify-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-3 border-blue-600 mb-4"></div>
            <p className="text-gray-600 text-lg"></p>
          </div>
        </div>
      )}
      <div className="flex gap-9 w-full -mt-4">
        <Sidebar />
        <div className="min-h-screen bg-background p-4 md:p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Header */}
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-bold text-foreground">
                Store Directory
              </h1>
              <p className="text-muted-foreground">
                Select a store to view available products
              </p>
            </div>

            {/* Stores Section */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">Stores</h2>
              <div className="overflow-x-auto">
                <div className="flex gap-4 pb-4 md:grid md:grid-cols-3 lg:grid-cols-6 md:gap-6">
                  {stores?.map((store) => (
                    <div
                      key={store?.id}
                      onClick={() => handleStoreSelect(store?.id)}
                      className={`flex-shrink-0 cursor-pointer transition-all duration-200 hover:scale-105 bg-card rounded-lg p-4 border-2 min-w-[120px] md:min-w-0 ${
                        selectedStore === store?.id
                          ? "border-primary shadow-lg ring-2 ring-primary/20"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <div className="flex flex-col items-center space-y-3">
                        <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden bg-muted">
                          <img
                            src={store?.images?.[0]?.url || "/placeholder.svg"}
                            alt={store?.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <h3 className="text-sm font-medium text-center text-foreground leading-tight">
                          {store?.name}
                        </h3>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Products Section */}
            {selectedStore && (
              <div className="space-y-4 animate-in fade-in duration-500">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-foreground">
                    Select Products To Send
                  </h2>
                  {selectedProducts.size > 0 && (
                    <span className="text-sm text-muted-foreground">
                      {selectedProducts.size} product
                      {selectedProducts.size !== 1 ? "s" : ""} selected
                    </span>
                  )}
                </div>
                <div className="bg-card rounded-lg border overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-muted/50">
                        <tr>
                          <th className="text-left p-4 font-medium text-foreground min-w-[60px]">
                            Select
                          </th>
                          <th className="text-left p-4 font-medium text-foreground min-w-[100px]">
                            Product
                          </th>
                          <th className="text-left p-4 font-medium text-foreground min-w-[200px]">
                            Name
                          </th>
                          <th className="text-left p-4 font-medium text-foreground min-w-[100px]">
                            Price
                          </th>
                          <th className="text-left p-4 font-medium text-foreground min-w-[80px]">
                            Stock
                          </th>
                          <th className="text-left p-4 font-medium text-foreground min-w-[120px]">
                            Category
                          </th>
                          <th className="text-left p-4 font-medium text-foreground min-w-[140px]">
                            Quantity
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {products?.map((product) => (
                          <tr
                            key={product?.id}
                            className={`border-t border-border transition-colors duration-150 ${
                              selectedProducts.has(product?.id)
                                ? "bg-primary/5 hover:bg-primary/10"
                                : "hover:bg-muted/30"
                            }`}
                          >
                            <td className="p-4">
                              <input
                                type="checkbox"
                                checked={selectedProducts.has(product?.id)}
                                onChange={() =>
                                  toggleProductSelection(product?.id)
                                }
                                className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-0"
                              />
                            </td>
                            <td className="p-4">
                              <div className="w-10 h-10 rounded-md overflow-hidden bg-muted">
                                <img
                                  src={
                                    product?.images?.[0]?.url ||
                                    "/placeholder.svg"
                                  }
                                  alt={product?.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            </td>
                            <td className="p-4 font-medium text-foreground">
                              {product?.name}
                            </td>
                            <td className="p-4 text-foreground font-semibold">
                              {product?.price}
                            </td>
                            <td className="p-4">
                              <span
                                className={`px-2 py-1 rounded-full text-xs font-medium ${
                                  product?.stock > 20
                                    ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                                    : product?.stock > 10
                                    ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
                                    : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                                }`}
                              >
                                {product?.stock}
                              </span>
                            </td>
                            <td className="p-4 text-muted-foreground">
                              {product?.Category?.name}
                            </td>
                            <td className="p-4">
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => decreaseQuantity(product?.id)}
                                  className="w-8 h-8 rounded-full border border-border hover:bg-muted transition-colors duration-150 flex items-center justify-center text-foreground hover:border-primary"
                                  disabled={!quantities[product?.id]}
                                >
                                  −
                                </button>
                                <span className="w-8 text-center font-medium text-foreground">
                                  {quantities[product?.id] || 0}
                                </span>
                                <button
                                  onClick={() => increaseQuantity(product?.id)}
                                  className="w-8 h-8 rounded-full border border-border hover:bg-muted transition-colors duration-150 flex items-center justify-center text-foreground hover:border-primary"
                                >
                                  +
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {selectedStore && selectedProducts.size > 0 && (
              <div className="flex justify-end mt-4">
                <button
                  onClick={placeOrder}
                  className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition"
                >
                  Place Order
                </button>
              </div>
            )}

            {/* Empty State */}
            {!selectedStore && (
              <div className="text-center py-12 text-muted-foreground">
                <p className="text-lg">
                  Select a store above to view its products
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
