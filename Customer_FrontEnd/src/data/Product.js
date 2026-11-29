// import shirt from "../assets/photos/shirt.jfif";
// import tshirt from "../assets/photos/t-shirt.jfif";
// import winter from "../assets/photos/winter.jfif";
// import jeans from "../assets/photos/jeans.jfif";
// import lower from "../assets/photos/lower.webp";
const products = [
    {
        id: 1,
        name: "White Shirt",
        price: 599,
       
        rating: 4.5,
    },
     {
    id: 2,
    name: "T-Shirt",
    price: 699,
    
    rating: 4.3,
  },
  {
    id: 3,
    name: "Winter-Shirt",
    price: 999,
  
    rating: 4.7,
  },
  {
    id: 4,
    name: "Denim-Jeans",
    price: 1299,
    
    rating: 4.8,
  },
  {
    id: 5,
    name: "State-Fit-Lower",
    price: 699,
   
    rating: 4.8,
  },
  {
    id: 6,
    name: "Classic Brown Shirt",
    price: 899,
    rating: "⭐⭐⭐⭐☆",
    category: "shirt",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT71Z-pVeLk8Yh0vsvHwsRhKIzhQlIuWyOtnRpAFYlXbg&s=10"
  },
  {
    id: 7,
    name: "Blue Denim  Fit Shirt",
    price: 999,
    rating: "⭐⭐⭐⭐⭐",
    category: "shirt",
    image: "https://d1pdzcnm6xgxlz.cloudfront.net/tops/8905875722519-14.jpg"
  },
  {
    id: 8,
    name: "Printed Men Shirt",
    price: 1099,
    rating: "⭐⭐⭐⭐☆",
    category: "shirt",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUVBT91dziYsfWYbojHrWCXa7qlHH_eOmZMf_ONOEU6hU2wD8ZLDpyiVc&s=10"
  },
  {
    id: 9,
    name: "White Casual Shirt",
    price: 799,
    rating: "⭐⭐⭐⭐☆",
    category: "shirt",
    image: "https://uspoloassn.in/cdn/shop/files/1_a7fd3cce-66cf-4c1a-b1a5-d9e91a058b45.jpg"
  },
  {
    id: 10,
    name: "6-Pocket Jeans",
    price: 949,
    rating: "⭐⭐⭐⭐⭐",
    category: "shirt",
    image: "https://static.cilory.com/716887-thickbox_default/mens-straight-fit-denim-cargo-with-multiple-utility-pockets.jpg.webp"
  },
  {
    id: 11,
    name: "Light Blue Jeans",
    price: 1499,
    rating: "⭐⭐⭐⭐☆",
    category: "jeans",
    image: "https://offduty.in/cdn/shop/files/IMG_80822.webp?quality=80&v=1727295670&width=1200"
  },
  {
    id: 12,
    name: "Brown State-Fit Pant",
    price: 1599,
    rating: "⭐⭐⭐⭐⭐",
    category: "jeans",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6mITCOi8RhgJp1joWr-Clf9rXB3-uVvvhRofRMqCco_ILJM-VCW09BNI&s=10"
  },
  {
    id: 13,
    name: "Skinny Jeans",
    price: 1699,
    rating: "⭐⭐⭐⭐☆",
    category: "jeans",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzGIzF72ygxoZPNgmLFgbFGdP7qNM7RLs1zpBJWomjNH7MbajcW2E-_xYN&s=10"
  },
  {
    id: 14,
    name: "Printed T-Shirt",
    price: 1399,
    rating: "⭐⭐⭐⭐☆",
    category: "jeans",
    image: "https://veirdo.in/cdn/shop/files/67_21.jpg?v=1758284987"
  },
  {
    id: 15,
    name: "Colar T-Shirt",
    price: 1299,
    rating: "⭐⭐⭐⭐⭐",
    category: "jeans",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT05MxS0IL8ghZ01qJ8WSR2PUgRkiwNH-9UvUgiphICVO6ZoHVnXEq_twk&s=10"
  },
  {
    id: 16,
    name: "Brown T-Shirt",
    price: 1799,
    rating: "⭐⭐⭐⭐⭐",
    category: "hoodie",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT05MxS0IL8ghZ01qJ8WSR2PUgRkiwNH-9UvUgiphICVO6ZoHVnXEq_twk&s=10"
  },
  {
    id: 17,
    name: "White Polo T-shirt",
    price: 1699,
    rating: "⭐⭐⭐⭐☆",
    category: "hoodie",
    image: "https://assets.ajio.com/medias/sys_master/root/20241018/WV1G/67123e94f9b8ef490bc6b473/-473Wx593H-469704879-white-MODEL.jpg"
  },
  {
    id: 18,
    name: "Back Printes T-Shirt",
    price: 2499,
    rating: "⭐⭐⭐⭐⭐",
    category: "jacket",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGNrJtw1Y61QUbfRHrX9GmbSr9pRsb_V4uI9DXxCsyccBSqPX4SqRtE9U&s=10"
  },
  {
    id: 19,
    name: "State Fit-Lower",
    price: 3499,
    rating: "⭐⭐⭐⭐⭐",
    category: "jacket",
    image: "https://images.meesho.com/images/products/743842018/idoc4_512.webp?width=512"
  },
  {
    id: 20,
    name: "Black Fit-Lower",
    price: 2999,
    rating: "⭐⭐⭐⭐☆",
    category: "jacket",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSol-J9beIR4aAMjXm71PHvLfDS2FMNiw4Kx7GS8IaOOPmq4nR7Y84IYmwb&s=10"
  },
  {
    id: 21,
    name: "Printed Lower",
    price: 2199,
    rating: "⭐⭐⭐⭐☆",
    category: "shoes",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_gBBMq21INX04uTk5ZKlXozYTjy4IgAvKqx2wJadzjg3wEXkiFZOcPBc&s=10"
  },
  {
    id: 22,
    name: "Gym Lower",
    price: 2599,
    rating: "⭐⭐⭐⭐⭐",
    category: "shoes",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9sV6lrkz_2BijDl3WGcLmz4Uev6M6RHK_vV7nEvhmWg&s"
  },
  {
    id: 23,
    name: "Running Lower",
    price: 1999,
    rating: "⭐⭐⭐⭐☆",
    category: "shoes",
    image: "https://dollar-s3-bucket.s3.ap-south-1.amazonaws.com/wp-content/uploads/DOLLAR_07-04-2316579.jpg"
  },
  {
    id: 24,
    name: "Lower Set",
    price: 2899,
    rating: "⭐⭐⭐⭐⭐",
    category: "shoes",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYZO-2amPAOYiD1HNYXu2BY-ufyBV8D7YXLylTC2rdwEqE-ydH0KYscjI&s=10"
  },
  {
    id: 25,
    name: "Jipper Lower",
    price: 3999,
    rating: "⭐⭐⭐⭐⭐",
    category: "watch",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPOv_ewAL64XrrE6Y4TqOF7DTnjkgqqF6rTCjhWfU5ny5Zzonue34M_LRc&s=10"
  }
];

export default products;
