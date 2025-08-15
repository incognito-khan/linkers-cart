import React, { useState } from "react";
import Images from "@/assets/Requirements/Requirements";
import Image from "next/image";
import moment from "moment";
import { EllipsisVertical } from "lucide-react";
import { delCoupon, getAllDashboardCoupons } from "@/store/slices/couponSlice";
import {
  delProduct,
  getAllDashboardProducts,
} from "@/store/slices/productSlice";
import { updateShipment, delShipment } from "@/store/slices/shipmentSlice";
import { updateOrder } from "@/store/slices/orderSlice";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";

const data = [
  {
    name: "Jagarnath S.",
    date: "24.05.2023",
    amount: "$124.97",
    status: "Paid",
  },
  { name: "Anand G.", date: "23.05.2023", amount: "$55.42", status: "Pending" },
  { name: "Kartik S.", date: "23.05.2023", amount: "$89.90", status: "Paid" },
  {
    name: "Rakesh S.",
    date: "22.05.2023",
    amount: "$144.94",
    status: "Pending",
  },
  { name: "Anup S.", date: "22.05.2023", amount: "$70.52", status: "Paid" },
];

const TableComponent = ({ data }) => {
  return (
    <div className="bg-white rounded-lg shadow-md w-full p-4 2xl:h-[392px] overflow-y-auto border border-gray-200">
      <table className="hidden sm:table min-w-full table-fixed">
        <thead>
          <tr className="bg-gray-100">
            <th className="py-2 px-4 text-left font-medium text-gray-600">
              Name
            </th>
            <th className="py-2 px-4 text-left font-medium text-gray-600">
              Date
            </th>
            <th className="py-2 px-4 text-left font-medium text-gray-600">
              Amount
            </th>
            <th className="py-2 px-4 text-left font-medium text-gray-600">
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          {data?.map((item, index) => (
            <tr key={index} className="border-b last:border-none :bg-gray-50">
              <td className="py-3 px-4 text-gray-800">
                {item?.shippingAddress?.fullName}
              </td>
              <td className="py-3 px-4 text-gray-800">
                {moment(item?.createdAt).format("DD MMM YYYY, h:mm A")}
              </td>
              <td className="py-3 px-4 text-gray-800">{item?.totalAmount}</td>
              <td className="py-3 px-4">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    item?.status === "DELIVERED"
                      ? "bg-green-100 text-green-800"
                      : "bg-blue-200 text-blue-800"
                  }`}
                >
                  {item?.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Stacked layout for small devices */}
      <div className="block sm:hidden">
        {data?.map((item, index) => (
          <div key={index} className="border-b last:border-none py-3">
            <div className="flex justify-between px-4 py-1">
              <span className="font-medium text-gray-600">Name</span>
              <span className="text-gray-800">
                {item?.shippingAddress?.fullName}
              </span>
            </div>
            <div className="flex justify-between px-4 py-1">
              <span className="font-medium text-gray-600">Date</span>
              <span className="text-gray-800">
                {moment(item?.createdAt).format("DD MMM YYYY, h:mm A")}
              </span>
            </div>
            <div className="flex justify-between px-4 py-1">
              <span className="font-medium text-gray-600">Amount</span>
              <span className="text-gray-800">{item?.totalAmount}</span>
            </div>
            <div className="flex justify-between px-4 py-1">
              <span className="font-medium text-gray-600">Status</span>
              <span
                className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  item?.status === "DELIVERED"
                    ? "bg-green-100 text-green-800"
                    : "bg-blue-200 text-blue-800"
                }`}
              >
                {item?.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TableComponent;

const products = [
  {
    imgSrc: Images.Clothes1,
    name: "Men Grey Hoodie",
    price: "$49.90",
    unitsSold: 204,
  },
  {
    imgSrc: Images.Clothes2,
    name: "Women Striped T-Shirt",
    price: "$34.90",
    unitsSold: 155,
  },
  {
    imgSrc: Images.Clothes3,
    name: "Women White T-Shirt",
    price: "$40.90",
    unitsSold: 120,
  },
  {
    imgSrc: Images.Clothes4,
    name: "Men White T-Shirt",
    price: "$49.90",
    unitsSold: 204,
  },
  {
    imgSrc: Images.Clothes5,
    name: "Women Red T-Shirt",
    price: "$34.90",
    unitsSold: 155,
  },
];

export const ProductTableComponent = ({ products }) => {
  return (
    <div
      className="bg-white rounded-lg shadow-md p-4 
    2xl:h-[400px] xl:h-[400px] lg:h-[370px] sm:h-[360px] w-full sm:mt-0 mt-5 border border-gray-200"
    >
      <table className="min-w-full table-fixed">
        <thead>
          <tr className="bg-gray-100">
            <th className="py-2 px-2 md:px-4 text-left font-medium text-gray-600">
              Name
            </th>
            <th className="py-2 px-2 md:px-4 text-left font-medium text-gray-600">
              Price
            </th>
            <th className="py-2 px-2 md:px-4 text-left font-medium text-gray-600">
              Units Sold
            </th>
          </tr>
        </thead>
        <tbody>
          {products?.map((product, index) => (
            <tr
              key={index}
              className="border-b last:border-none hover:bg-gray-50"
            >
              <td className="py-3 px-2 md:px-4 flex items-center space-x-2 md:space-x-3">
                <img
                  src={product?.images?.[0]?.url}
                  alt={product?.name}
                  className="w-8 h-8 md:w-9 md:h-9 rounded-sm object-cover cursor-pointer"
                />
                <span className="text-gray-800 text-sm md:text-base">
                  {product?.name}
                </span>
              </td>
              <td className="py-3 px-2 md:px-4 text-gray-800 text-sm md:text-base">
                {product?.price}
              </td>
              <td className="py-3 px-2 md:px-4 text-gray-800 text-sm md:text-base">
                {product?.unitsSold}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const orders = [
  {
    order: "#12312B",
    date: "May 5, 4:20 PM",
    customer: "Arlene McCoy",
    paymentStatus: "Paid",
    orderStatus: "Ready",
    total: "$49.90",
  },
  {
    order: "#12323C",
    date: "May 5, 4:15 PM",
    customer: "Albert Flores",
    paymentStatus: "Paid",
    orderStatus: "Ready",
    total: "$34.36",
  },
  {
    order: "#51232A",
    date: "May 5, 4:15 PM",
    customer: "Darlene Robertson",
    paymentStatus: "Paid",
    orderStatus: "Ready",
    total: "$5.51",
  },
  {
    order: "#23354D",
    date: "May 5, 4:12 PM",
    customer: "Theresa Webb",
    paymentStatus: "Paid",
    orderStatus: "Shipped",
    total: "$29.74",
  },
  {
    order: "#51392C",
    date: "May 5, 4:12 PM",
    customer: "Savannah Nguyen",
    paymentStatus: "Paid",
    orderStatus: "Waiting",
    total: "$23.06",
  },
  {
    order: "#53622A",
    date: "May 5, 4:10 PM",
    customer: "Courtney Henry",
    paymentStatus: "Paid",
    orderStatus: "Shipped",
    total: "$87.44",
  },
  {
    order: "#34232D",
    date: "May 5, 4:10 PM",
    customer: "Jacob Jones",
    paymentStatus: "Paid",
    orderStatus: "Ready",
    total: "$44.55",
  },
  {
    order: "#56212D",
    date: "May 5, 4:08 PM",
    customer: "Ronald Richards",
    paymentStatus: "Paid",
    orderStatus: "Ready",
    total: "$36.79",
  },
  {
    order: "#76543E",
    date: "May 5, 4:08 PM",
    customer: "Dianne Russell",
    paymentStatus: "Paid",
    orderStatus: "Shipped",
    total: "$28.78",
  },
  {
    order: "#12353C",
    date: "May 5, 4:05 PM",
    customer: "Robert Fox",
    paymentStatus: "Paid",
    orderStatus: "Shipped",
    total: "$96.46",
  },
  {
    order: "#12352C",
    date: "May 5, 4:05 PM",
    customer: "Cody Fisher",
    paymentStatus: "Pending",
    orderStatus: "Received",
    total: "$25.53",
  },
  {
    order: "#45340D",
    date: "May 5, 4:04 PM",
    customer: "Wade Warren",
    paymentStatus: "Pending",
    orderStatus: "Ready",
    total: "$50.54",
  },
  {
    order: "#12352C",
    date: "May 5, 4:04 PM",
    customer: "Eleanor Pena",
    paymentStatus: "Pending",
    orderStatus: "Ready",
    total: "$63.47",
  },
  {
    order: "#12332A",
    date: "May 5, 4:03 PM",
    customer: "Jane Cooper",
    paymentStatus: "Pending",
    orderStatus: "Received",
    total: "$91.63",
  },
];

export const OrderTableComponent = ({
  orders,
  handleViewOrder,
  handleDeleteOrder,
  setLoading,
  gettingOrders,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [idOpened, setIdOpened] = useState("");
  const [editOrderId, setEditOrderId] = useState(null);
  const [newStatus, setNewStatus] = useState("");
  const [newPaymentStatus, setNewPaymentStatus] = useState("");
  const dispatch = useDispatch();
  const router = useRouter();

  const handleUpdateStatus = async (orderId) => {
    await dispatch(
      updateOrder({
        orderId: orderId,
        status: newStatus,
        paymentStatus: newPaymentStatus,
        setLoading,
      })
    ).unwrap();
    setEditOrderId(null);
    gettingOrders();
  };
  return (
    <div className="relative">
      <div className="overflow-x-auto w-full p-4 text-white">
        <div className="hidden sm:block">
          {/* Desktop Table */}
          <table className="min-w-full table-auto border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-300">
                <th className="px-4 py-2 text-left">Order No.</th>
                <th className="px-4 py-2 text-left">Customer</th>
                <th className="px-4 py-2 text-left">Payment Status</th>
                <th className="px-4 py-2 text-left">Order Status</th>
                <th className="px-4 py-2 text-left">Total</th>
                <th className="px-4 py-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders?.map((order, index) => (
                <tr key={index} className="border-b border-gray-200">
                  <td className="px-4 py-2">
                    {/* {moment(order?.createdAt).format("DD MMM YYYY, h:mm A")} */}
                    {order?.orderNumber}
                  </td>
                  <td className="px-4 py-2">
                    {order?.shippingAddress?.fullName}
                  </td>
                  <td className="px-4 py-2">
                    {editOrderId === order.id ? (
                      <select
                        value={newPaymentStatus}
                        onChange={(e) => setNewPaymentStatus(e.target.value)}
                        className="text-white p-1 rounded focus:outline-none"
                      >
                        <option
                          value="PENDING"
                          className="text-gray-600 text-sm"
                        >
                          PENDING
                        </option>
                        <option value="PAID" className="text-gray-600 text-sm">
                          PAID
                        </option>
                        <option
                          value="FAILED"
                          className="text-gray-600 text-sm"
                        >
                          FAILED
                        </option>
                        <option
                          value="REFUNDED"
                          className="text-gray-600 text-sm"
                        >
                          REFUNDED
                        </option>
                      </select>
                    ) : (
                      <span
                        className={`inline-block px-2 py-1 text-xs font-semibold rounded ${
                          order?.paymentStatus === "Paid"
                            ? "bg-green-200 text-green-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {order?.paymentStatus}
                      </span>
                    )}
                    {editOrderId === order.id && (
                      <div className="mt-2 flex gap-2">
                        <button
                          onClick={() => handleUpdateStatus(order.id)}
                          className="bg-blue-500 text-white px-3 py-1 rounded cursor-pointer"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditOrderId(null)}
                          className="bg-gray-500 text-white px-3 py-1 rounded cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-2">
                    {editOrderId === order.id ? (
                      <select
                        value={newStatus}
                        onChange={(e) => setNewStatus(e.target.value)}
                        className="p-1 rounded text-white focus:outline-none"
                      >
                        <option
                          value="PENDING"
                          className="text-gray-600 text-sm"
                        >
                          PENDING
                        </option>
                        <option
                          value="PROCESSING"
                          className="text-gray-600 text-sm"
                        >
                          PROCESSING
                        </option>
                        <option
                          value="SHIPPED"
                          className="text-gray-600 text-sm"
                        >
                          SHIPPED
                        </option>
                        <option
                          value="DELIVERED"
                          className="text-gray-600 text-sm"
                        >
                          DELIVERED
                        </option>
                        <option
                          value="CANCELLED"
                          className="text-gray-600 text-sm"
                        >
                          CANCELLED
                        </option>
                      </select>
                    ) : (
                      <span
                        className={`inline-block px-2 py-1 text-xs font-semibold rounded ${
                          order.orderStatus === "Ready"
                            ? "bg-orange-400 text-black"
                            : order.orderStatus === "Shipped"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {order?.status}
                      </span>
                    )}
                    {editOrderId === order.id && (
                      <div className="mt-2 flex gap-2">
                        <button
                          onClick={() => handleUpdateStatus(order.id)}
                          className="bg-blue-500 text-white px-3 py-1 rounded cursor-pointer"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditOrderId(null)}
                          className="bg-gray-500 text-white px-3 py-1 rounded cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-2">{order?.totalAmount}</td>
                  <td className="px-4 py-2">
                    <div
                      className="flex justify-center items-center cursor-pointer"
                      onClick={() => {
                        setIdOpened(order?.id);
                        setIsOpen(!isOpen);
                      }}
                    >
                      <EllipsisVertical />
                    </div>
                    {isOpen && idOpened === order.id && (
                      <div className="origin-top-right z-40 absolute right-2 mt-2 w-fit rounded-md shadow-lg bg-white dark:bg-gray-900 ring-1 ring-black ring-opacity-5">
                        <div
                          className="py-2"
                          role="menu"
                          aria-orientation="vertical"
                          aria-labelledby="options-menu"
                        >
                          <button
                            className="block w-full text-start px-4 py-2 text-sm text-primary hover:bg-gray-100 cursor-pointer"
                            role="menuitem"
                            onClick={() => {
                              setEditOrderId(order.id);
                              setNewStatus(order.status);
                              setNewPaymentStatus(order.paymentStatus);
                              setIsOpen(false);
                              setIdOpened("");
                            }}
                          >
                            Edit
                          </button>
                          <button
                            className="block w-full text-start px-4 py-2 text-sm text-primary hover:bg-gray-100 cursor-pointer"
                            role="menuitem"
                            onClick={() => {
                              router.push(`/order-details/${order?.id}`);
                              setIsOpen(false);
                              setIdOpened("");
                            }}
                          >
                            Track Order
                          </button>
                          <button
                            className="block w-full text-start px-4 py-2 text-sm text-primary hover:bg-gray-100 cursor-pointer"
                            role="menuitem"
                            onClick={() => {
                              handleViewOrder(order);
                              setIsOpen(false);
                              setIdOpened("");
                            }}
                          >
                            View
                          </button>
                          <button
                            className="block w-full text-start px-4 py-2 text-sm text-primary hover:bg-gray-100 cursor-pointer"
                            role="menuitem"
                            onClick={() => {
                              handleDeleteOrder(order?.id);
                              setIsOpen(false);
                              setIdOpened("");
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="sm:hidden">
          {/* Mobile Cards */}
          {/* {orders.map((order, index) => (
          <div
            key={index}
            className="border border-gray-300 rounded-lg shadow-md mb-4 text-white mr-3 w-full"
          >
            <div className="flex justify-between gap-2 p-4 border-gray-200">
              <p className="font-semibold">Order:</p>
              <p>{order.order}</p>
            </div>
            <div className="p-4 flex gap-2 justify-between  border-gray-200">
              <p className="font-semibold">Date:</p>
              <p>{order.date}</p>
            </div>
            <div className="p-4 flex gap-2 justify-between  border-gray-200">
              <p className="font-semibold">Customer:</p>
              <p>{order.customer}</p>
            </div>
            <div className="p-4 flex gap-2 justify-between  border-gray-200">
              <p className="font-semibold">Payment Status:</p>
              <span
                className={`inline-block px-2 py-1 text-xs font-semibold rounded ${
                  order.paymentStatus === "Paid"
                    ? "bg-green-100 text-green-800"
                    : "bg-gray-100 text-gray-800"
                }`}
              >
                {order.paymentStatus}
              </span>
            </div>
            <div className="p-4 flex gap-2 justify-between  border-gray-200">
              <p className="font-semibold">Order Status:</p>
              <span
                className={`inline-block px-2 py-1 text-xs font-semibold rounded ${
                  order.orderStatus === "Ready"
                    ? "bg-orange-100 text-orange-800"
                    : order.orderStatus === "Shipped"
                    ? "bg-blue-100 text-blue-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {order.orderStatus}
              </span>
            </div>
            <div className="p-4 flex gap-2 justify-between">
              <p className="font-semibold">Total:</p>
              <p>{order.total}</p>
            </div>
          </div>
        ))} */}
        </div>
      </div>
    </div>
  );
};

export const ProductTable = ({
  products,
  selectedProducts,
  setSelectedProducts,
  handleViewProduct,
  handleEdit,
  setLoading,
}) => {
  // Array of products with details
  // const products = [
  //   {
  //     name: "Men Grey Hoodie",
  //     category: "Hoodies",
  //     inventory: "95 in stock",
  //     color: "Black",
  //     price: "$49.90",
  //     rating: "5.0 (32 Votes)",
  //     image: Images.Product1, // Replace with actual image source
  //   },
  //   {
  //     name: "Women Striped T-Shirt",
  //     category: "T-Shirt",
  //     inventory: "56 in stock",
  //     color: "White",
  //     price: "$34.90",
  //     rating: "4.8 (24 Votes)",
  //     image: Images.Product2, // Replace with actual image source
  //   },
  //   {
  //     name: "Women White T-Shirt",
  //     category: "T-Shirt",
  //     inventory: "Out of Stock",
  //     color: "White",
  //     price: "$40.90",
  //     rating: "5.0 (54 Votes)",
  //     image: Images.Product3, // Replace with actual image source
  //   },
  //   {
  //     name: "Men White T-Shirt",
  //     category: "T-Shirt",
  //     inventory: "32 in stock",
  //     color: "White",
  //     price: "$49.90",
  //     rating: "4.5 (31 Votes)",
  //     image: Images.Product4, // Replace with actual image source
  //   },
  //   {
  //     name: "Women Red T-Shirt",
  //     category: "T-Shirt",
  //     inventory: "Out of Stock",
  //     color: "Red",
  //     price: "$34.90",
  //     rating: "4.9 (22 Votes)",
  //     image: Images.Product5, // Replace with actual image source
  //   },
  //   {
  //     name: "Men Blue Hoodie",
  //     category: "Hoodies",
  //     inventory: "76 in stock",
  //     color: "Blue",
  //     price: "$59.90",
  //     rating: "4.7 (18 Votes)",
  //     image: Images.Product6, // Replace with actual image source
  //   },
  //   {
  //     name: "Women Yellow T-Shirt",
  //     category: "T-Shirt",
  //     inventory: "48 in stock",
  //     color: "Yellow",
  //     price: "$29.90",
  //     rating: "4.6 (45 Votes)",
  //     image: Images.Product7, // Replace with actual image source
  //   },
  //   {
  //     name: "Men Black T-Shirt",
  //     category: "T-Shirt",
  //     inventory: "Out of Stock",
  //     color: "Black",
  //     price: "$39.90",
  //     rating: "4.3 (21 Votes)",
  //     image: Images.Product8, // Replace with actual image source
  //   },
  //   {
  //     name: "Women Pink T-Shirt",
  //     category: "T-Shirt",
  //     inventory: "12 in stock",
  //     color: "Pink",
  //     price: "$24.90",
  //     rating: "4.8 (27 Votes)",
  //     image: Images.Product9, // Replace with actual image source
  //   },
  //   {
  //     name: "Men Green Hoodie",
  //     category: "Hoodies",
  //     inventory: "40 in stock",
  //     color: "Green",
  //     price: "$69.90",
  //     rating: "4.9 (34 Votes)",
  //     image: Images.Product10, // Replace with actual image source
  //   },
  // ];

  const [isOpen, setIsOpen] = useState(false);
  const [idOpened, setIdOpened] = useState("");
  const dispatch = useDispatch();

  const handleDeleteProduct = async (id) => {
    await dispatch(delProduct({ productIds: [id], setLoading })).unwrap();
    dispatch(getAllDashboardProducts({ setLoading }));
  };
  return (
    <div className="relative">
      <div className="overflow-x-auto">
        {/* Table Layout for Larger Screens */}
        <table className="hidden sm:table min-w-full border-collapse text-white">
          <thead>
            <tr className="">
              {/* <th className="border-b  px-4 py-2 text-left">
              <input type="checkbox" />
            </th> */}
              <th className="border-b  px-4 py-2 text-left"></th>
              <th className="border-b  px-4 py-2 text-left">Product</th>
              <th className="border-b  px-4 py-2 text-left">Inventory</th>
              <th className="border-b  px-4 py-2 text-left">Color</th>
              <th className="border-b  px-4 py-2 text-left">Price</th>
              <th className="border-b  px-4 py-2 text-left">Category</th>
              <th className="border-b  px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products?.map((product, index) => {
              const isChecked = selectedProducts.includes(product.id);

              const handleCheckboxChange = (e) => {
                if (e.target.checked) {
                  setSelectedProducts((prev) => [...prev, product.id]);
                } else {
                  setSelectedProducts((prev) =>
                    prev.filter((id) => id !== product.id)
                  );
                }
              };
              return (
                <tr key={index} className="border-b border-white">
                  <td className="border-b border-gray-300 px-4 py-2">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={handleCheckboxChange}
                    />
                  </td>
                  <td className="px-2 py-2 align-middle">
                    <div className="flex items-center gap-2">
                      <img
                        src={product?.images?.[0]?.url}
                        alt={product?.name}
                        className="w-6 h-6 object-cover rounded"
                      />
                      <div className="leading-tight">
                        <p className="text-sm font-medium">{product?.name}</p>
                        <p className="text-xs text-gray-400">
                          {product?.Category?.name}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="border-b border-gray-300 px-4 py-2">
                    <span
                      className={`px-2 sm:block md:inline lg:block xl:inline py-1 text-xs font-semibold rounded ${
                        product?.stock === "Out of Stock"
                          ? "bg-red-100 text-red-800"
                          : ""
                      }`}
                    >
                      {product?.stock}
                    </span>
                  </td>
                  <td className="border-b border-gray-300 px-4 py-2">Black</td>
                  <td className="border-b border-gray-300 px-4 py-2">
                    {product?.price}
                  </td>
                  <td className="border-b border-gray-300 px-4 py-2 capitalize">
                    {product?.Category?.name}
                  </td>
                  <td className="p-4 text-gray-300">
                    <div
                      className="flex justify-center items-center cursor-pointer"
                      onClick={() => {
                        setIdOpened(product?.id);
                        setIsOpen(!isOpen);
                      }}
                    >
                      <EllipsisVertical />
                    </div>
                    {isOpen && idOpened === product.id && (
                      <div className="origin-top-right z-40 absolute right-2 mt-2 w-fit rounded-md shadow-lg bg-white dark:bg-gray-900 ring-1 ring-black ring-opacity-5">
                        <div
                          className="py-2"
                          role="menu"
                          aria-orientation="vertical"
                          aria-labelledby="options-menu"
                        >
                          <button
                            className="block w-full text-start px-4 py-2 text-sm text-primary hover:bg-gray-100 cursor-pointer"
                            role="menuitem"
                            onClick={() => {
                              handleEdit(product.id);
                              setIsOpen(false);
                              setIdOpened("");
                            }}
                          >
                            Edit
                          </button>
                          <button
                            className="block w-full text-start px-4 py-2 text-sm text-primary hover:bg-gray-100 cursor-pointer"
                            role="menuitem"
                            onClick={() => {
                              handleViewProduct(product);
                              setIsOpen(false);
                              setIdOpened("");
                            }}
                          >
                            View
                          </button>
                          <button
                            className="block w-full text-start px-4 py-2 text-sm text-primary hover:bg-gray-100 cursor-pointer"
                            role="menuitem"
                            onClick={() => {
                              handleDeleteProduct(product?.id);
                              setIsOpen(false);
                              setIdOpened("");
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Card Layout for Smaller Screens */}
        <div className="sm:hidden">
          {products?.map((product, index) => (
            <div
              key={index}
              className="border rounded-md mt-2 border-gray-300 mb-4 p-4 text-white"
            >
              <div className="flex items-center mb-2">
                <img
                  src={product?.images?.[0]?.url}
                  alt={product?.name}
                  className="w-8 h-8 object-cover rounded mr-2"
                />
                <div>
                  <p className="font-medium">{product?.name}</p>
                  <p className="text-sm text-gray-500">{product?.category}</p>
                </div>
              </div>
              <div className="flex justify-between mb-2">
                <span className="font-medium">Inventory:</span>
                <span
                  className={`px-2 sm:block md:inline lg:block xl:inline py-1 text-xs font-semibold rounded ${
                    product?.stock === "Out of Stock"
                      ? "bg-red-100 text-red-800"
                      : ""
                  }`}
                >
                  {product?.stock}
                </span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="font-medium">Color:</span>
                <span>{product?.color}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="font-medium">Price:</span>
                <span>{product?.price}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="font-medium">Rating:</span>
                <span>{product?.rating}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const order = [
  {
    order: "#23534D",
    date: "May 25, 3:12 PM",
    status: "Pending",
    price: "$29.74",
  },
  {
    order: "#12512B",
    date: "May 10, 2:00 PM",
    status: "Completed",
    price: "$23.06",
  },
  {
    order: "#23534D",
    date: "April 18, 8:00 AM",
    status: "Completed",
    price: "$29.74",
  },
  {
    order: "#76543E",
    date: "April 12, 8:00 AM",
    status: "Completed",
    price: "$23.06",
  },
  {
    order: "#51323C",
    date: "April 10, 4:12 PM",
    status: "Completed",
    price: "$23.06",
  },
];

export const OrderTable = () => {
  return (
    <div className="w-full px-4">
      <div className="hidden sm:block">
        <table className="w-full bg-custom-purple text-white">
          <thead>
            <tr className="text-left">
              <th className="p-4">Order</th>
              <th className="p-4">Date</th>
              <th className="p-4">Order Status</th>
              <th className="p-4">Price</th>
            </tr>
          </thead>
          <tbody>
            {order.map((order, index) => (
              <tr key={index} className="border-t border-gray-600">
                <td className="p-4">{order.order}</td>
                <td className="p-4">{order.date}</td>
                <td className="p-4">
                  <span
                    className={`px-2 py-1 rounded ${
                      order.status === "Pending"
                        ? "bg-gray-300 text-gray-700"
                        : "bg-green-300 text-green-900"
                    }`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="p-4">{order.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Card Layout for Small Screens */}
      <div className="sm:hidden space-y-4">
        {order.map((order, index) => (
          <div
            key={index}
            className="bg-custom-purple text-white p-4 rounded-lg border border-gray-600 space-y-2"
          >
            <div className="flex justify-between">
              <span className="font-semibold">Order:</span>
              <span>{order.order}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Date:</span>
              <span>{order.date}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Order Status:</span>
              <span
                className={`px-2 py-1 rounded ${
                  order.status === "Pending"
                    ? "bg-gray-300 text-gray-700"
                    : "bg-green-300 text-green-900"
                }`}
              >
                {order.status}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Price:</span>
              <span>{order.price}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export function ShowShipmentTable({
  shipments,
  fetchingAllShipments,
  setLoading,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [idOpened, setIdOpened] = useState("");
  const [editShipmentId, setEditShipmentId] = useState(null);
  const [newStatus, setNewStatus] = useState("");
  const dispatch = useDispatch();
  const router = useRouter();

  const handleUpdateStatus = async (shipmentId) => {
    await dispatch(
      updateShipment({
        shipmentId: shipmentId,
        status: newStatus,
        setLoading,
      })
    ).unwrap();
    setEditShipmentId(null);
    fetchingAllShipments();
  };

  const handleDeleteShipment = async (shipmentId) => {
    await dispatch(delShipment({ shipmentId, setLoading })).unwrap();
    fetchingAllShipments();
  };
  return (
    <div className="container w-full mx-auto relative">
      {/* Table format for larger screens */}
      <div className="hidden sm:block">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-gray-300 text-center">
              <th className="p-4 text-left border-b border-gray-300">
                Tracking No.
              </th>
              <th className="p-4 text-left border-b border-gray-300">
                Delivery Time
              </th>
              <th className="p-4 text-left border-b border-gray-300">
                Address
              </th>
              <th className="p-4 text-left border-b border-gray-300">Price</th>
              <th className="p-4 text-left border-b border-gray-300">Status</th>
              <th className="p-4 text-left border-b border-gray-300">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {shipments?.map((item, index) => {
              const totalPrice = item?.items?.reduce(
                (sum, i) => sum + (i.price || 0),
                0
              );
              return (
                <tr key={index} className="border-b border-gray-300">
                  <td className="p-4">{item?.trackingNumber}</td>
                  <td className="p-4">
                    {moment(item?.deliveredAt).format("DD MMM YYYY")}
                  </td>
                  <td className="p-4">
                    {item?.address?.city}, {item?.address?.country}
                  </td>
                  <td className="p-4">${totalPrice}</td>
                  <td className="p-4">
                    {editShipmentId === item?.id ? (
                      <select
                        value={newStatus}
                        onChange={(e) => setNewStatus(e.target.value)}
                        className="p-1 rounded text-white focus:outline-none"
                      >
                        <option
                          value="PENDING"
                          className="text-gray-600 text-sm"
                        >
                          PENDING
                        </option>
                        <option
                          value="SHIPPED"
                          className="text-gray-600 text-sm"
                        >
                          SHIPPED
                        </option>
                        <option
                          value="PARTIAL_SHIPPED"
                          className="text-gray-600 text-sm"
                        >
                          PARTIAL SHIPPED
                        </option>
                        <option
                          value="IN_TRANSIT"
                          className="text-gray-600 text-sm"
                        >
                          IN TRANSIT
                        </option>
                        <option
                          value="DELIVERED"
                          className="text-gray-600 text-sm"
                        >
                          DELIVERED
                        </option>
                        <option
                          value="CANCELLED"
                          className="text-gray-600 text-sm"
                        >
                          CANCELLED
                        </option>
                        <option
                          value="RETURNED"
                          className="text-gray-600 text-sm"
                        >
                          RETURNED
                        </option>
                      </select>
                    ) : (
                      <span
                        className={`inline-block px-2 py-1 text-xs font-semibold rounded ${
                          item?.status === "IN_TRANSIT"
                            ? "bg-orange-400 text-black"
                            : item?.status === "SHIPPED" ||
                              item?.status === "PARTIAL_SHIPPED"
                            ? "bg-blue-100 text-blue-800"
                            : item?.status === "CANCELLED"
                            ? "bg-red-100 text-red-800"
                            : item?.status === "DELIVERED"
                            ? "bg-green-100 text-green-800"
                            : item?.status === "RETURNED"
                            ? "bg-red-100 text-red-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {item?.status}
                      </span>
                    )}
                    {editShipmentId === item?.id && (
                      <div className="mt-2 flex gap-2">
                        <button
                          onClick={() => handleUpdateStatus(item?.id)}
                          className="bg-blue-500 text-white px-3 py-1 rounded cursor-pointer"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditShipmentId(null)}
                          className="bg-gray-500 text-white px-3 py-1 rounded cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </td>
                  <td className="p-4">
                    <div
                      className="flex justify-center items-center cursor-pointer"
                      onClick={() => {
                        setIdOpened(item?.id);
                        setIsOpen(!isOpen);
                      }}
                    >
                      <EllipsisVertical />
                    </div>
                    {isOpen && idOpened === item?.id && (
                      <div className="origin-top-right z-40 absolute right-2 mt-2 w-fit rounded-md shadow-lg bg-white dark:bg-gray-900 ring-1 ring-black ring-opacity-5">
                        <div
                          className="py-2"
                          role="menu"
                          aria-orientation="vertical"
                          aria-labelledby="options-menu"
                        >
                          <button
                            className="block w-full text-start px-4 py-2 text-sm text-primary hover:bg-gray-100 cursor-pointer"
                            role="menuitem"
                            onClick={() => {
                              setEditShipmentId(item?.id);
                              setNewStatus(item?.status);
                              setIsOpen(false);
                              setIdOpened("");
                            }}
                          >
                            Edit
                          </button>
                          {/* <button
                            className="block w-full text-start px-4 py-2 text-sm text-primary hover:bg-gray-100 cursor-pointer"
                            role="menuitem"
                            onClick={() => {
                              router.push(`/order-details/${order?.id}`);
                              setIsOpen(false);
                              setIdOpened("");
                            }}
                          >
                            Track Order
                          </button> */}
                          <button
                            className="block w-full text-start px-4 py-2 text-sm text-primary hover:bg-gray-100 cursor-pointer"
                            role="menuitem"
                            onClick={() => {
                              router.push(
                                `/admin-dashboard/shipments/${item?.id}`
                              );
                              setIsOpen(false);
                              setIdOpened("");
                            }}
                          >
                            View
                          </button>
                          <button
                            className="block w-full text-start px-4 py-2 text-sm text-primary hover:bg-gray-100 cursor-pointer"
                            role="menuitem"
                            onClick={() => {
                              handleDeleteShipment(item?.id);
                              setIsOpen(false);
                              setIdOpened("");
                            }}
                          >
                            Delete
                          </button>
                          {/* <button
                            className="block w-full text-start px-4 py-2 text-sm text-primary hover:bg-gray-100 cursor-pointer"
                            role="menuitem"
                            onClick={() => {
                              handleDeleteOrder(order?.id);
                              setIsOpen(false);
                              setIdOpened("");
                            }}
                          >
                            Delete
                          </button> */}
                        </div>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="sm:hidden mt-10">
        {shipments?.map((item, index) => {
          const totalPrice = item?.items?.reduce(
            (sum, i) => sum + (i.price || 0),
            0
          );
          console.log(totalPrice, "totalPrice");

          return (
            <div
              key={index}
              className="p-4 mb-4 border rounded-md border-gray-300"
            >
              <div className="flex justify-between ">
                <span className="font-semibold">Name:</span>
                <span>{item?.trackingNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Delivery Time:</span>
                <span>{moment(item?.deliveredAt).format("DD MMM YYYY")}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Price:</span>
                <span>${totalPrice?.toFixed(2)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
export function AddShipmentTable() {
  return (
    <div className="container w-full mx-auto">
      {/* Table format for larger screens */}
      <div className="hidden sm:block">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-gray-300 text-center">
              <th className="p-4 text-left border-b border-gray-300">
                Shipment Name
              </th>
              <th className="p-4 text-left border-b border-gray-300">
                Delivery Time
              </th>
              <th className="p-4 text-left border-b border-gray-300">
                Shipment Cost
              </th>
            </tr>
          </thead>
          <tbody>
            {Data.map((item, index) => (
              <tr key={index} className="border-b border-gray-300">
                <td className="p-4">{item.name}</td>
                <td className="p-4">{item.deliveryTime}</td>
                <td className="p-4">${item.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="sm:hidden mt-10">
        {Data.map((item, index) => (
          <div
            key={index}
            className="p-4 mb-4 border rounded-md border-gray-300"
          >
            <div className="flex justify-between ">
              <span className="font-semibold">Name:</span>
              <span>{item.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Delivery Time:</span>
              <span>{item.deliveryTime}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Price:</span>
              <span>${item.price}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const Coupondata = [
  {
    couponName: "Summer discount 10% off",
    code: "Summer2020",
    usage: "15 times",
    status: "Active",
    date: "May 5, 2020 - May 15, 2020",
  },
  {
    couponName: "Free shipping on all items",
    code: "Shipfreeme15",
    usage: "42 times",
    status: "Active",
    date: "May 5, 2020 - May 15, 2020",
  },
  {
    couponName: "Discount for women clothes 5%",
    code: "Womenclothing5",
    usage: "12 times",
    status: "Active",
    date: "April 12, 2020 - April 20, 2020",
  },
  {
    couponName: "Summer discount 10% off",
    code: "Summer2020",
    usage: "8 times",
    status: "Active",
    date: "April 12, 2020 - April 20, 2020",
  },
  {
    couponName: "Free shipping on all items",
    code: "Shipfreeme15",
    usage: "18 times",
    status: "Active",
    date: "April 12, 2020 - April 20, 2020",
  },
  {
    couponName: "Discount for women clothes 10%",
    code: "Womenclothing10",
    usage: "57 times",
    status: "Active",
    date: "Feb 14, 2020 - Feb 20, 2020",
  },
  {
    couponName: "Summer discount 15% off",
    code: "Summer2020",
    usage: "16 times",
    status: "Active",
    date: "Feb 14, 2020 - Feb 20, 2020",
  },
  {
    couponName: "Free shipping on all items",
    code: "Shipfreeme15",
    usage: "15 times",
    status: "Expired",
    date: "Feb 14, 2020 - Feb 20, 2020",
  },
  {
    couponName: "Discount for women clothes 10%",
    code: "Womenclothing10",
    usage: "12 times",
    status: "Expired",
    date: "Feb 14, 2020 - Feb 20, 2020",
  },
  {
    couponName: "Discount for women clothes 5%",
    code: "Womenclothing5",
    usage: "76 times",
    status: "Expired",
    date: "Feb 14, 2020 - Feb 20, 2020",
  },
];

export function CouponTable({
  coupons,
  selectedCoupons,
  setSelectedCoupons,
  setLoading,
  handleEditOpen,
  handleViewCoupon,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [idOpened, setIdOpened] = useState("");
  const dispatch = useDispatch();

  const handleDeleteCoupons = async (id) => {
    await dispatch(delCoupon({ couponIds: [id], setLoading })).unwrap();
    dispatch(getAllDashboardCoupons({ setLoading }));
  };
  return (
    <div className="relative">
      <div className="overflow-x-auto hidden sm:block">
        <table className="min-w-full border-collapse">
          <thead>
            <tr className=" text-gray-300">
              <th className="p-4 text-left border-b border-gray-700"></th>
              <th className="p-4 text-left border-b border-gray-700">
                Coupon Name
              </th>
              <th className="p-4 text-left border-b border-gray-700">Usage</th>
              <th className="p-4 text-left border-b border-gray-700">
                Max Usage
              </th>
              <th className="p-4 text-left border-b border-gray-700">
                End Date
              </th>
              <th className="p-4 text-left border-b border-gray-700">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {coupons?.map((item, index) => {
              const isChecked = selectedCoupons.includes(item.id);

              const handleCheckboxChange = (e) => {
                if (e.target.checked) {
                  setSelectedCoupons((prev) => [...prev, item.id]);
                } else {
                  setSelectedCoupons((prev) =>
                    prev.filter((id) => id !== item.id)
                  );
                }
              };
              return (
                <tr key={index} className="border-b border-gray-700">
                  <td className="p-4">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={handleCheckboxChange}
                    />
                  </td>
                  <td className="p-4 flex items-center">
                    <Image
                      src={Images.Coupon1}
                      className="w-10 h-10 mr-3"
                      alt=""
                    />
                    <div>
                      <div className="font-semibold text-white">
                        {item?.name}
                      </div>
                      <div className="text-gray-400 text-sm">{item?.code}</div>
                    </div>
                  </td>
                  <td className="p-4 text-gray-300">{item?.usedCount}</td>
                  <td className="p-4 text-gray-300">{item?.maxUsage}</td>
                  {/* <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-white text-sm ${
                      item?.status === "Active" ? "bg-green-500" : "bg-gray-500"
                    }`}
                  >
                    {item?.status}
                  </span>
                </td> */}
                  <td className="p-4 text-gray-300">
                    <p>{moment(item?.endDate).format("DD MMM YYYY")}</p>
                  </td>
                  <td className="p-4 text-gray-300">
                    <div
                      className="flex justify-center items-center cursor-pointer"
                      onClick={() => {
                        setIdOpened(item?.id);
                        setIsOpen(!isOpen);
                      }}
                    >
                      <EllipsisVertical />
                    </div>
                    {isOpen && idOpened === item.id && (
                      <div className="origin-top-right z-40 absolute right-2 mt-2 w-fit rounded-md shadow-lg bg-white dark:bg-gray-900 ring-1 ring-black ring-opacity-5">
                        <div
                          className="py-2"
                          role="menu"
                          aria-orientation="vertical"
                          aria-labelledby="options-menu"
                        >
                          <button
                            className="block w-full text-start px-4 py-2 text-sm text-primary hover:bg-gray-100 cursor-pointer"
                            role="menuitem"
                            onClick={() => {
                              handleEditOpen(item);
                              setIsOpen(false);
                              setIdOpened("");
                            }}
                          >
                            Edit
                          </button>
                          <button
                            className="block w-full text-start px-4 py-2 text-sm text-primary hover:bg-gray-100 cursor-pointer"
                            role="menuitem"
                            onClick={() => {
                              handleViewCoupon(item);
                              setIsOpen(false);
                              setIdOpened("");
                            }}
                          >
                            View
                          </button>
                          <button
                            className="block w-full text-start px-4 py-2 text-sm text-primary hover:bg-gray-100 cursor-pointer"
                            role="menuitem"
                            onClick={() => {
                              handleDeleteCoupons(item?.id);
                              setIsOpen(false);
                              setIdOpened("");
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="block sm:hidden space-y-4">
        {coupons?.map((coupon, index) => (
          <div
            key={index}
            className="p-3 border text-white rounded-lg space-y-2"
          >
            <div className="flex items-center space-x-2">
              <Image src={Images.Coupon1} className="w-10 h-10" alt="" />
              <div>
                <div>{coupon?.name}</div>
                <div className="text-sm text-gray-400">{coupon?.code}</div>
              </div>
            </div>
            <div className="flex justify-between text-sm">
              <span>Usage:</span>
              <span>{coupon?.usedCount}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Max Usage:</span>
              <span>{coupon?.maxUsage}</span>
            </div>
            {/* <div className="flex justify-between text-sm">
              <span>Status:</span>
              <span
                className={`px-2 py-1 rounded-full ${
                  coupon?.status === "Active" ? "bg-green-500" : "bg-gray-500"
                }`}
              >
                {coupon?.status}
              </span>
            </div> */}
            <div className="flex justify-between text-sm">
              <span>Date:</span>
              <span>{moment(coupon?.startDate).format("DD MMM YYYY")}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
