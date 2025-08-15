export const deliveryAddresses = [
    {
      id: 1,
      name: "Jack Jennas",
      address: "8424 James Lane South San Francisco, CA 94080",
      pinCode: "+380",
      phone: "+ 380 (0564) 53-29-68",
      type: "Home",
      selected: false,
    },
    {
      id: 2,
      name: "Jack Jennas",
      address: "Nakhimovskiy R-N / Lastovaya Ul., bld. 5/A, appt. 12",
      pinCode: "+380",
      phone: "+ 380 (0564) 53-29-68",
      type: "Office",
      selected: true,
    },
  ]
  
  export const deliveryOptions = [
    {
      id: 1,
      name: "Standard Delivery Option",
      selected: true,
    },
    {
      id: 2,
      name: "Future Delivery Option",
      selected: false,
    },
  ]
  
  export const paymentOptions = [
    {
      id: 1,
      name: "Cash On Delivery",
      description: "Pay digitally with SMS Pay Link. Cash may not be accepted in COVID restricted areas. Know more.",
      selected: true,
      hasDropdown: true,
    },
    {
      id: 2,
      name: "Credit or Debit Card",
      selected: false,
      hasDropdown: true,
    },
    {
      id: 3,
      name: "Net Banking",
      selected: false,
      hasDropdown: true,
    },
    {
      id: 4,
      name: "My Wallet",
      selected: false,
      hasDropdown: true,
    },
  ]
  
  export const orderItems = [
    {
      id: 1,
      name: "Bell pepper",
      quantity: 1,
      price: 32.34,
      image: "/placeholder.svg?height=50&width=50",
    },
    {
      id: 2,
      name: "Eggplant",
      quantity: 3,
      price: 12.23,
      image: "/placeholder.svg?height=50&width=50",
    },
    {
      id: 3,
      name: "Onion",
      quantity: 2,
      price: 18.27,
      image: "/placeholder.svg?height=50&width=50",
    },
    {
      id: 4,
      name: "Potato",
      quantity: 1,
      price: 26.9,
      image: "/placeholder.svg?height=50&width=50",
    },
    {
      id: 5,
      name: "Baby Chili",
      quantity: 1,
      price: 19.28,
      image: "/placeholder.svg?height=50&width=50",
    },
    {
      id: 6,
      name: "Broccoli",
      quantity: 2,
      price: 29.69,
      image: "/placeholder.svg?height=50&width=50",
    },
  ]
  
  export const orderSummary = {
    subtotal: 111.81,
    shipping: 8.9,
    tax: 29.498,
    couponDiscount: -23.1,
    total: 19.28,
  }
  
  export const availableOffers = [
    "Combo: BB Royal Almond/Badam Californian, Extra Bold 100 gm...",
    "combo: Royal Cashew Californian, Extra Bold 100 gm + BB Royal Honey 500 gm",
  ]
  