const mockHotelsData = [
  {
    id: 40140,
    imageUrl:
      "https://rukmini-ct.flixcart.com/q_75,w_420,h_300,fl_progressive,e_sharpen:80,c_fill,dpr_2,f_auto/ct-hotel-images/places/hotels/cms/4014/40140/images/image_40140_c49c4a3f-a71d-4084-8741-be4d6a3f9a59_proc.jpeg",
    name: "The Chancery Pavillion",
    price: 6000,
    inclusions: [
      "Free Wifi",
      "Free Breakfast",
      "Free Parking",
      "Free Airport Shuttle",
    ],
    location: "Hotel in Residency Road, Ashok Nagar • 3.4 km from Cubbon Park",
    rating: 4.3,
    description:
      "Location: With a stay at The LaLiT Golf & Spa Resort Goa in Canacona, you'll be 2.2 mi (3.6 km) from Palolem Beach and 6.9 mi (11.1 km) from Agonda Beach. This 5-star resort is 7.4 mi (11.8 km) from Cotigao Wildlife Sanctuary and 16.3 mi (26.2 km) from Cabo de Rama Fort.Rooms: Make yourself at home in one of the 255 individually furnished guestrooms, featuring minibars and plasma televisions. Your Select Comfort bed comes with premium bedding. Rooms have private balconies. Complimentary wireless Internet access keeps you connected, and satellite programming is available for your entertainment. Private bathrooms with separate bathtubs and showers feature designer toiletries and bathrobes.",
  },
  {
    id: 4263988,
    imageUrl:
      "https://rukmini-ct.flixcart.com/q_75,w_420,h_300,fl_progressive,e_sharpen:80,c_fill,dpr_2,f_auto/ct-hotel-images/places/hotels/cms/4263/4263988/images/image_4263988_9dcefdd9-1016-49ae-b440-def84b3ce8b5.jpeg",
    name: "Bloom Hub - ORR Marathahalli",
    price: 10000,
    inclusions: ["Free Wifi", "Free Airport Shuttle"],
    location: "Hotel in Residency Road, Ashok Nagar • 3.4 km from Cubbon Park",
    rating: 4.7,
    description:
      "Location: With a stay at The LaLiT Golf & Spa Resort Goa in Canacona, you'll be 2.2 mi (3.6 km) from Palolem Beach and 6.9 mi (11.1 km) from Agonda Beach. This 5-star resort is 7.4 mi (11.8 km) from Cotigao Wildlife Sanctuary and 16.3 mi (26.2 km) from Cabo de Rama Fort.Rooms: Make yourself at home in one of the 255 individually furnished guestrooms, featuring minibars and plasma televisions.",
  },
  {
    id: 791794,
    imageUrl:
      "https://rukmini-ct.flixcart.com/q_75,w_420,h_300,fl_progressive,e_sharpen:80,c_fill,dpr_2,f_auto/ct-hotel-images/places/hotels/cms/7917/791794/images/image_791794_e391c2cb-6d9f-45d4-afdd-a2a9df284000_proc.jpeg",
    name: "Bloom Hub - ORR Marathahalli",
    price: 8667,
    inclusions: ["Free Airport Shuttle"],
    location:
      "Hotel in Whitefield • 7.7 km from HAL Heritage Centre and Aerospace Museum",
    rating: 4.5,
    description:
      "Location: With a stay at The LaLiT Golf & Spa Resort Goa in Canacona, you'll be 2.2 mi (3.6 km) from Palolem Beach and 6.9 mi (11.1 km) from Agonda Beach. This 5-star resort is 7.4 mi (11.8 km) from Cotigao Wildlife Sanctuary.",
  },
  {
    id: 40155,
    imageUrl:
      "https://rukmini-ct.flixcart.com/q_75,w_420,h_300,fl_progressive,e_sharpen:80,c_fill,dpr_2,f_auto/ct-hotel-images/places/hotels/cms/4015/40155/images/bab97567_z_proc.jpg",
    name: "The Chancery Pavillion",
    price: 4567,
    inclusions: ["Free Wifi", "Free Airport Shuttle"],
    location: "Hotel in Sivanchetti Gardens • 4.5 km from Cubbon Park",
    rating: 4.2,
    description:
      "Location: With a stay at The LaLiT Golf & Spa Resort Goa in Canacona, you'll be 2.2 mi (3.6 km) from Palolem Beach and 6.9 mi (11.1 km) from Agonda Beach.",
  },
  {
    id: 4264156,
    imageUrl:
      "https://rukmini-ct.flixcart.com/q_75,w_420,h_300,fl_progressive,e_sharpen:80,c_fill,dpr_2,f_auto/ct-hotel-images/places/hotels/cms/4264/4264156/images/image_4264156_d3add493-ea5a-48e1-a532-f356f8c14dee_proc.jpeg",
    name: "The Chancery Pavillion",
    price: 9876,
    inclusions: ["Free Wifi", "Free Breakfast", "Free Parking"],
    location:
      "Hotel in Bannerghatta Road, BTM 1st Stage • 7.2 km from Lalbagh Botanical Garden",
    rating: 4.8,
    description:
      "Location: With a stay at The LaLiT Golf & Spa Resort Goa in Canacona, you'll be 2.2 mi (3.6 km) from Palolem Beach.",
  },
  {
    id: 40439,
    imageUrl:
      "https://rukmini-ct.flixcart.com/q_75,w_420,h_300,fl_progressive,e_sharpen:80,c_fill,dpr_2,f_auto/ct-hotel-images/places/hotels/cms/4043/40439/images/239b8436_z_proc.jpg",
    name: "The LaliT Golf & Spa Resort Goa",
    price: 7389,
    inclusions: [],
    location: "Resort in Canacona • 1.8 km from Patnem Beach",
    rating: 4.5,
    description:
      "Location: With a stay at The LaLiT Golf & Spa Resort Goa in Canacona, you'll be 2.2 mi (3.6 km) from Palolem Beach and 6.9 mi (11.1 km) from Agonda Beach.",
  },
  {
    id: 4269739,
    imageUrl:
      "https://rukmini-ct.flixcart.com/q_75,w_420,h_300,fl_progressive,e_sharpen:80,c_fill,dpr_2,f_auto/ct-hotel-images/places/hotels/cms/4269/4269739/images/image_4269739_1b95f471-2e67-4ec1-af42-5307dd1a3537.jpeg",
    name: "Romeo Lane The Boutique Resort",
    price: 10000,
    inclusions: ["Free Wifi", "Free Airport Shuttle"],
    location: "Resort in Vagator • 3.1 km from Chapora Beach",
    rating: 3.8,
    description:
      "Location: With a stay at The LaLiT Golf & Spa Resort Goa in Canacona, you'll be 2.2 mi (3.6 km) from Palolem Beach.",
  },
  {
    id: 41661,
    imageUrl:
      "https://rukmini-ct.flixcart.com/q_75,w_420,h_300,fl_progressive,e_sharpen:80,c_fill,dpr_2,f_auto/ct-hotel-images/places/hotels/cms/4166/41661/images/image_41661_25b4bdcf-f2fb-4666-bd13-a5548c104c1e_proc.jpeg",
    name: "Bogmallo Beach Resort",
    price: 8667,
    inclusions: ["Free Airport Shuttle"],
    location: "Resort in Bogmalo • 2.3 km from Dabolim Airport",
    rating: 3.9,
    description:
      "Location: With a stay at The LaLiT Golf & Spa Resort Goa in Canacona, you'll be 2.2 mi (3.6 km) from Palolem Beach.",
  },
  {
    id: 334724,
    imageUrl:
      "https://rukmini-ct.flixcart.com/q_75,w_420,h_300,fl_progressive,e_sharpen:80,c_fill,dpr_2,f_auto/ct-hotel-images/places/hotels/cms/3347/334724/images/image_334724_ea30c45f-5edb-415c-b474-337d5b971679_proc.jpeg",
    name: "La Cabana Beach Resort, A Beachfront Resort",
    price: 4567,
    inclusions: ["Free Wifi", "Free Airport Shuttle"],
    location: "Resort in Mandrem • 600 m from Ashvem Beach",
    rating: 4.3,
    description:
      "Location: With a stay at The LaLiT Golf & Spa Resort Goa in Canacona, you'll be 2.2 mi (3.6 km) from Palolem Beach.",
  },
  {
    id: 40450,
    imageUrl:
      "https://rukmini-ct.flixcart.com/q_75,w_420,h_300,fl_progressive,e_sharpen:80,c_fill,dpr_2,f_auto/ct-hotel-images/places/hotels/cms/4045/40450/images/image_40450_03ced3df-0e27-45c8-b321-326863638d3d_proc.jpeg",
    name: "Kenilworth Resort & Spa, Goa",
    price: 4353,
    inclusions: ["Free Wifi"],
    location: "Hotel in Utorda • 3.0 km from Majorda Beach",
    rating: 4.4,
    description:
      "Location: With a stay at The LaLiT Golf & Spa Resort Goa in Canacona, you'll be 2.2 mi (3.6 km) from Palolem Beach.",
  },
];

export default mockHotelsData;
