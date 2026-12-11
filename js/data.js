/* Crave restaurant and food database */
const restaurants = [
  {
    "id": "spice-garden",
    "name": "Spice Garden",
    "cuisine": "Indian, Bangladeshi",
    "rating": 4.9,
    "deliveryTime": "25-35 min",
    "deliveryFee": 50,
    "priceForTwo": 700,
    "featured": true,
    "cover": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1100&q=85",
    "description": "Authentic South Asian flavours, aromatic spices and traditional recipes prepared fresh."
  },
  {
    "id": "burger-house",
    "name": "Burger House",
    "cuisine": "American, Fast Food",
    "rating": 4.8,
    "deliveryTime": "20-30 min",
    "deliveryFee": 40,
    "priceForTwo": 700,
    "featured": true,
    "cover": "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1100&q=85",
    "description": "Juicy gourmet burgers, crispy fries and delicious house-made sauces."
  },
  {
    "id": "bella-italia",
    "name": "Bella Italia",
    "cuisine": "Italian, Pizza, Pasta",
    "rating": 4.7,
    "deliveryTime": "30-40 min",
    "deliveryFee": 60,
    "priceForTwo": 700,
    "featured": true,
    "cover": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1100&q=85",
    "description": "Handcrafted pizzas, creamy pasta and comforting Italian favourites."
  },
  {
    "id": "sushi-story",
    "name": "Sushi Story",
    "cuisine": "Japanese, Asian",
    "rating": 4.8,
    "deliveryTime": "30-45 min",
    "deliveryFee": 70,
    "priceForTwo": 700,
    "featured": false,
    "cover": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1100&q=85",
    "description": "Fresh sushi, Asian bowls and Japanese-inspired dishes."
  },
  {
    "id": "sweet-treats",
    "name": "Sweet Treats",
    "cuisine": "Desserts, Bakery",
    "rating": 4.9,
    "deliveryTime": "20-30 min",
    "deliveryFee": 40,
    "priceForTwo": 700,
    "featured": true,
    "cover": "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=1100&q=85",
    "description": "Fresh cakes, pastries, waffles and delightful desserts."
  },
  {
    "id": "green-bowl",
    "name": "Green Bowl",
    "cuisine": "Healthy, Vegetarian",
    "rating": 4.6,
    "deliveryTime": "20-35 min",
    "deliveryFee": 45,
    "priceForTwo": 700,
    "featured": false,
    "cover": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1100&q=85",
    "description": "Fresh salads, nutritious bowls and wholesome meals."
  }
];
const foods = [
  {
    "id": "sp-01",
    "name": "Chicken Biryani",
    "price": 280,
    "category": "Biryani",
    "rating": 4.9,
    "tag": "Non-Veg",
    "image": "https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=800&q=85",
    "description": "Aromatic rice with tender chicken, traditional spices and crispy onions.",
    "popular": true,
    "restaurantId": "spice-garden"
  },
  {
    "id": "sp-02",
    "name": "Beef Kacchi Biryani",
    "price": 380,
    "category": "Biryani",
    "rating": 4.9,
    "tag": "Non-Veg",
    "image": "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=85",
    "description": "Slow-cooked beef kacchi with fragrant rice and authentic spices.",
    "popular": true,
    "restaurantId": "spice-garden"
  },
  {
    "id": "sp-03",
    "name": "Butter Chicken",
    "price": 320,
    "category": "Fast Food",
    "rating": 4.8,
    "tag": "Non-Veg",
    "image": "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=85",
    "description": "Tender chicken in a rich, creamy tomato and butter sauce.",
    "popular": true,
    "restaurantId": "spice-garden"
  },
  {
    "id": "sp-04",
    "name": "Chicken Tikka",
    "price": 260,
    "category": "Fast Food",
    "rating": 4.7,
    "tag": "Non-Veg",
    "image": "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=85",
    "description": "Spiced grilled chicken served with refreshing mint chutney.",
    "popular": false,
    "restaurantId": "spice-garden"
  },
  {
    "id": "sp-05",
    "name": "Paneer Masala",
    "price": 240,
    "category": "Vegetarian",
    "rating": 4.6,
    "tag": "Veg",
    "image": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=85",
    "description": "Soft cottage cheese in a creamy Indian masala gravy.",
    "popular": false,
    "restaurantId": "spice-garden"
  },
  {
    "id": "sp-06",
    "name": "Garlic Naan",
    "price": 80,
    "category": "Fast Food",
    "rating": 4.7,
    "tag": "Veg",
    "image": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=85",
    "description": "Freshly baked naan topped with garlic, butter and coriander.",
    "popular": false,
    "restaurantId": "spice-garden"
  },
  {
    "id": "sp-07",
    "name": "Mango Lassi",
    "price": 120,
    "category": "Drinks",
    "rating": 4.8,
    "tag": "Veg",
    "image": "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=85",
    "description": "Refreshing yogurt drink blended with sweet ripe mango.",
    "popular": false,
    "restaurantId": "spice-garden"
  },
  {
    "id": "sp-08",
    "name": "Gulab Jamun",
    "price": 100,
    "category": "Dessert",
    "rating": 4.8,
    "tag": "Veg",
    "image": "https://images.unsplash.com/photo-1666190092159-8e4c5a0e3f30?auto=format&fit=crop&w=800&q=85",
    "description": "Soft milk dumplings soaked in rose and cardamom syrup.",
    "popular": false,
    "restaurantId": "spice-garden"
  },
  {
    "id": "bu-01",
    "name": "Classic Beef Burger",
    "price": 280,
    "category": "Burger",
    "rating": 4.8,
    "tag": "Non-Veg",
    "image": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=85",
    "description": "Juicy beef patty with lettuce, tomato, cheese and house sauce.",
    "popular": true,
    "restaurantId": "burger-house"
  },
  {
    "id": "bu-02",
    "name": "Double Cheese Burger",
    "price": 380,
    "category": "Burger",
    "rating": 4.9,
    "tag": "Non-Veg",
    "image": "https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=800&q=85",
    "description": "Two beef patties layered with melted cheese and special sauce.",
    "popular": true,
    "restaurantId": "burger-house"
  },
  {
    "id": "bu-03",
    "name": "Crispy Chicken Burger",
    "price": 260,
    "category": "Burger",
    "rating": 4.7,
    "tag": "Non-Veg",
    "image": "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=800&q=85",
    "description": "Golden crispy chicken with crunchy lettuce and mayonnaise.",
    "popular": true,
    "restaurantId": "burger-house"
  },
  {
    "id": "bu-04",
    "name": "BBQ Burger",
    "price": 420,
    "category": "Burger",
    "rating": 4.8,
    "tag": "Non-Veg",
    "image": "https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=800&q=85",
    "description": "Grilled beef with smoky BBQ sauce and melted cheese.",
    "popular": false,
    "restaurantId": "burger-house"
  },
  {
    "id": "bu-05",
    "name": "Loaded French Fries",
    "price": 180,
    "category": "Fast Food",
    "rating": 4.6,
    "tag": "Veg",
    "image": "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=85",
    "description": "Golden fries topped with melted cheese and special seasoning.",
    "popular": false,
    "restaurantId": "burger-house"
  },
  {
    "id": "bu-06",
    "name": "Chicken Nuggets",
    "price": 200,
    "category": "Fast Food",
    "rating": 4.7,
    "tag": "Non-Veg",
    "image": "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=85",
    "description": "Crispy chicken nuggets served with signature dipping sauce.",
    "popular": false,
    "restaurantId": "burger-house"
  },
  {
    "id": "bu-07",
    "name": "Chocolate Milkshake",
    "price": 150,
    "category": "Drinks",
    "rating": 4.8,
    "tag": "Veg",
    "image": "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=85",
    "description": "Thick and creamy chocolate milkshake.",
    "popular": false,
    "restaurantId": "burger-house"
  },
  {
    "id": "bu-08",
    "name": "Chicken Wrap",
    "price": 230,
    "category": "Fast Food",
    "rating": 4.6,
    "tag": "Non-Veg",
    "image": "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=85",
    "description": "Grilled chicken and fresh vegetables in soft flatbread.",
    "popular": false,
    "restaurantId": "burger-house"
  },
  {
    "id": "be-01",
    "name": "Margherita Pizza",
    "price": 450,
    "category": "Pizza",
    "rating": 4.8,
    "tag": "Veg",
    "image": "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=800&q=85",
    "description": "Classic pizza with mozzarella, fresh basil and tomato sauce.",
    "popular": true,
    "restaurantId": "bella-italia"
  },
  {
    "id": "be-02",
    "name": "Pepperoni Pizza",
    "price": 550,
    "category": "Pizza",
    "rating": 4.9,
    "tag": "Non-Veg",
    "image": "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=85",
    "description": "Cheesy pizza topped with pepperoni and Italian herbs.",
    "popular": true,
    "restaurantId": "bella-italia"
  },
  {
    "id": "be-03",
    "name": "Chicken Alfredo Pasta",
    "price": 380,
    "category": "Pasta",
    "rating": 4.8,
    "tag": "Non-Veg",
    "image": "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=800&q=85",
    "description": "Creamy Alfredo pasta with grilled chicken and parmesan.",
    "popular": true,
    "restaurantId": "bella-italia"
  },
  {
    "id": "be-04",
    "name": "Spaghetti Bolognese",
    "price": 360,
    "category": "Pasta",
    "rating": 4.7,
    "tag": "Non-Veg",
    "image": "https://images.unsplash.com/photo-1551892374-ecf8754cf8b0?auto=format&fit=crop&w=800&q=85",
    "description": "Italian spaghetti with rich slow-cooked meat and tomato sauce.",
    "popular": false,
    "restaurantId": "bella-italia"
  },
  {
    "id": "be-05",
    "name": "Four Cheese Pizza",
    "price": 620,
    "category": "Pizza",
    "rating": 4.9,
    "tag": "Veg",
    "image": "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=800&q=85",
    "description": "A cheese lover's pizza with four varieties of Italian cheese.",
    "popular": false,
    "restaurantId": "bella-italia"
  },
  {
    "id": "be-06",
    "name": "Lasagna",
    "price": 420,
    "category": "Pasta",
    "rating": 4.8,
    "tag": "Non-Veg",
    "image": "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=800&q=85",
    "description": "Layered pasta with meat sauce, béchamel and cheese.",
    "popular": false,
    "restaurantId": "bella-italia"
  },
  {
    "id": "be-07",
    "name": "Tiramisu",
    "price": 220,
    "category": "Dessert",
    "rating": 4.9,
    "tag": "Veg",
    "image": "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=85",
    "description": "Coffee-flavoured dessert with mascarpone cream.",
    "popular": false,
    "restaurantId": "bella-italia"
  },
  {
    "id": "be-08",
    "name": "Lemon Iced Tea",
    "price": 110,
    "category": "Drinks",
    "rating": 4.5,
    "tag": "Veg",
    "image": "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=85",
    "description": "Chilled tea with fresh lemon and a hint of sweetness.",
    "popular": false,
    "restaurantId": "bella-italia"
  },
  {
    "id": "su-01",
    "name": "Salmon Sushi Roll",
    "price": 420,
    "category": "Sushi",
    "rating": 4.9,
    "tag": "Non-Veg",
    "image": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=85",
    "description": "Fresh salmon and seasoned rice wrapped in delicate nori.",
    "popular": true,
    "restaurantId": "sushi-story"
  },
  {
    "id": "su-02",
    "name": "California Roll",
    "price": 350,
    "category": "Sushi",
    "rating": 4.8,
    "tag": "Non-Veg",
    "image": "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=800&q=85",
    "description": "Classic roll with avocado, cucumber and crab-style filling.",
    "popular": true,
    "restaurantId": "sushi-story"
  },
  {
    "id": "su-03",
    "name": "Chicken Teriyaki Bowl",
    "price": 390,
    "category": "Rice Bowl",
    "rating": 4.7,
    "tag": "Non-Veg",
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=85",
    "description": "Grilled chicken glazed with teriyaki sauce over seasoned rice.",
    "popular": true,
    "restaurantId": "sushi-story"
  },
  {
    "id": "su-04",
    "name": "Vegetable Sushi",
    "price": 280,
    "category": "Sushi",
    "rating": 4.6,
    "tag": "Veg",
    "image": "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=800&q=85",
    "description": "Avocado, cucumber and vegetables rolled in seasoned rice.",
    "popular": false,
    "restaurantId": "sushi-story"
  },
  {
    "id": "su-05",
    "name": "Shrimp Tempura",
    "price": 460,
    "category": "Fast Food",
    "rating": 4.8,
    "tag": "Non-Veg",
    "image": "https://images.unsplash.com/photo-1625938144755-652e08e359b7?auto=format&fit=crop&w=800&q=85",
    "description": "Lightly battered crispy shrimp with dipping sauce.",
    "popular": false,
    "restaurantId": "sushi-story"
  },
  {
    "id": "su-06",
    "name": "Japanese Ramen",
    "price": 380,
    "category": "Fast Food",
    "rating": 4.7,
    "tag": "Non-Veg",
    "image": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=85",
    "description": "Warm noodle soup with rich broth and fresh toppings.",
    "popular": false,
    "restaurantId": "sushi-story"
  },
  {
    "id": "su-07",
    "name": "Mango Mochi",
    "price": 180,
    "category": "Dessert",
    "rating": 4.6,
    "tag": "Veg",
    "image": "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=85",
    "description": "Soft Japanese rice cakes filled with sweet mango cream.",
    "popular": false,
    "restaurantId": "sushi-story"
  },
  {
    "id": "su-08",
    "name": "Matcha Latte",
    "price": 190,
    "category": "Drinks",
    "rating": 4.8,
    "tag": "Veg",
    "image": "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=85",
    "description": "Smooth Japanese matcha blended with creamy milk.",
    "popular": false,
    "restaurantId": "sushi-story"
  },
  {
    "id": "sw-01",
    "name": "Chocolate Fudge Cake",
    "price": 220,
    "category": "Dessert",
    "rating": 4.9,
    "tag": "Veg",
    "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=85",
    "description": "Rich chocolate cake layered with smooth fudge frosting.",
    "popular": true,
    "restaurantId": "sweet-treats"
  },
  {
    "id": "sw-02",
    "name": "Strawberry Cheesecake",
    "price": 280,
    "category": "Dessert",
    "rating": 4.8,
    "tag": "Veg",
    "image": "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=85",
    "description": "Creamy cheesecake topped with strawberries and berry sauce.",
    "popular": true,
    "restaurantId": "sweet-treats"
  },
  {
    "id": "sw-03",
    "name": "Belgian Waffle",
    "price": 200,
    "category": "Dessert",
    "rating": 4.8,
    "tag": "Veg",
    "image": "https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=800&q=85",
    "description": "Golden waffle topped with chocolate sauce and fresh fruit.",
    "popular": true,
    "restaurantId": "sweet-treats"
  },
  {
    "id": "sw-04",
    "name": "Red Velvet Cupcake",
    "price": 130,
    "category": "Dessert",
    "rating": 4.7,
    "tag": "Veg",
    "image": "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=800&q=85",
    "description": "Soft red velvet cupcake with cream cheese frosting.",
    "popular": false,
    "restaurantId": "sweet-treats"
  },
  {
    "id": "sw-05",
    "name": "Chocolate Brownie",
    "price": 160,
    "category": "Dessert",
    "rating": 4.8,
    "tag": "Veg",
    "image": "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=85",
    "description": "Warm fudgy brownie with a rich chocolate centre.",
    "popular": false,
    "restaurantId": "sweet-treats"
  },
  {
    "id": "sw-06",
    "name": "Vanilla Ice Cream",
    "price": 120,
    "category": "Dessert",
    "rating": 4.6,
    "tag": "Veg",
    "image": "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=85",
    "description": "Smooth and creamy classic vanilla ice cream.",
    "popular": false,
    "restaurantId": "sweet-treats"
  },
  {
    "id": "sw-07",
    "name": "Blueberry Muffin",
    "price": 140,
    "category": "Dessert",
    "rating": 4.7,
    "tag": "Veg",
    "image": "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=800&q=85",
    "description": "Freshly baked muffin filled with juicy blueberries.",
    "popular": false,
    "restaurantId": "sweet-treats"
  },
  {
    "id": "sw-08",
    "name": "Caramel Milkshake",
    "price": 180,
    "category": "Drinks",
    "rating": 4.8,
    "tag": "Veg",
    "image": "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=85",
    "description": "Creamy milkshake blended with caramel and vanilla.",
    "popular": false,
    "restaurantId": "sweet-treats"
  },
  {
    "id": "gr-01",
    "name": "Fresh Garden Salad",
    "price": 180,
    "category": "Salad",
    "rating": 4.7,
    "tag": "Veg",
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=85",
    "description": "Fresh greens, cucumber, tomatoes and light dressing.",
    "popular": true,
    "restaurantId": "green-bowl"
  },
  {
    "id": "gr-02",
    "name": "Avocado Toast",
    "price": 220,
    "category": "Healthy",
    "rating": 4.8,
    "tag": "Veg",
    "image": "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=85",
    "description": "Whole-grain toast topped with creamy avocado and herbs.",
    "popular": true,
    "restaurantId": "green-bowl"
  },
  {
    "id": "gr-03",
    "name": "Grilled Chicken Bowl",
    "price": 320,
    "category": "Healthy",
    "rating": 4.9,
    "tag": "Non-Veg",
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=85",
    "description": "Grilled chicken with brown rice and seasonal vegetables.",
    "popular": true,
    "restaurantId": "green-bowl"
  },
  {
    "id": "gr-04",
    "name": "Quinoa Power Bowl",
    "price": 290,
    "category": "Healthy",
    "rating": 4.7,
    "tag": "Veg",
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=85",
    "description": "Nutritious quinoa with avocado, chickpeas and vegetables.",
    "popular": false,
    "restaurantId": "green-bowl"
  },
  {
    "id": "gr-05",
    "name": "Fruit Smoothie Bowl",
    "price": 240,
    "category": "Healthy",
    "rating": 4.8,
    "tag": "Veg",
    "image": "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=800&q=85",
    "description": "Thick fruit smoothie topped with granola and fresh berries.",
    "popular": false,
    "restaurantId": "green-bowl"
  },
  {
    "id": "gr-06",
    "name": "Grilled Vegetable Wrap",
    "price": 200,
    "category": "Fast Food",
    "rating": 4.6,
    "tag": "Veg",
    "image": "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=85",
    "description": "Grilled vegetables wrapped in a whole-wheat tortilla.",
    "popular": false,
    "restaurantId": "green-bowl"
  },
  {
    "id": "gr-07",
    "name": "Fresh Orange Juice",
    "price": 120,
    "category": "Drinks",
    "rating": 4.8,
    "tag": "Veg",
    "image": "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=800&q=85",
    "description": "Freshly squeezed orange juice served chilled.",
    "popular": false,
    "restaurantId": "green-bowl"
  },
  {
    "id": "gr-08",
    "name": "Greek Yogurt Parfait",
    "price": 190,
    "category": "Dessert",
    "rating": 4.7,
    "tag": "Veg",
    "image": "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=85",
    "description": "Greek yogurt layered with granola, honey and fruit.",
    "popular": false,
    "restaurantId": "green-bowl"
  }
];
const categories = [
  {
    "id": "all",
    "name": "All Foods",
    "icon": "🍽️"
  },
  {
    "id": "Burger",
    "name": "Burger",
    "icon": "🍔"
  },
  {
    "id": "Pizza",
    "name": "Pizza",
    "icon": "🍕"
  },
  {
    "id": "Biryani",
    "name": "Biryani",
    "icon": "🍛"
  },
  {
    "id": "Pasta",
    "name": "Pasta",
    "icon": "🍝"
  },
  {
    "id": "Dessert",
    "name": "Dessert",
    "icon": "🍰"
  },
  {
    "id": "Drinks",
    "name": "Drinks",
    "icon": "🥤"
  },
  {
    "id": "Fast Food",
    "name": "Fast Food",
    "icon": "🍟"
  },
  {
    "id": "Healthy",
    "name": "Healthy",
    "icon": "🥗"
  },
  {
    "id": "Sushi",
    "name": "Sushi",
    "icon": "🍣"
  },
  {
    "id": "Salad",
    "name": "Salad",
    "icon": "🥬"
  },
  {
    "id": "Vegetarian",
    "name": "Vegetarian",
    "icon": "🥦"
  }
];
const galleryImages = [
  {
    "id": 1,
    "title": "Gourmet Burger",
    "category": "Fast Food",
    "image": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=85"
  },
  {
    "id": 2,
    "title": "Italian Pizza",
    "category": "Pizza",
    "image": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=85"
  },
  {
    "id": 3,
    "title": "Traditional Biryani",
    "category": "Biryani",
    "image": "https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=1200&q=85"
  },
  {
    "id": 4,
    "title": "Japanese Sushi",
    "category": "Asian",
    "image": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1200&q=85"
  },
  {
    "id": 5,
    "title": "Chocolate Cake",
    "category": "Dessert",
    "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=85"
  },
  {
    "id": 6,
    "title": "Green Salad",
    "category": "Healthy",
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=85"
  },
  {
    "id": 7,
    "title": "Italian Pasta",
    "category": "Pasta",
    "image": "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=85"
  },
  {
    "id": 8,
    "title": "Strawberry Cake",
    "category": "Dessert",
    "image": "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=1200&q=85"
  },
  {
    "id": 9,
    "title": "French Fries",
    "category": "Fast Food",
    "image": "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1200&q=85"
  },
  {
    "id": 10,
    "title": "Fruit Bowl",
    "category": "Healthy",
    "image": "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=1200&q=85"
  },
  {
    "id": 11,
    "title": "Milkshake",
    "category": "Drinks",
    "image": "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=1200&q=85"
  },
  {
    "id": 12,
    "title": "Waffles",
    "category": "Dessert",
    "image": "https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=1200&q=85"
  },
  {
    "id": 13,
    "title": "Chicken Tikka",
    "category": "Biryani",
    "image": "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=1200&q=85"
  },
  {
    "id": 14,
    "title": "Avocado Toast",
    "category": "Healthy",
    "image": "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=85"
  },
  {
    "id": 15,
    "title": "Lasagna",
    "category": "Pasta",
    "image": "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=1200&q=85"
  },
  {
    "id": 16,
    "title": "Orange Juice",
    "category": "Drinks",
    "image": "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=1200&q=85"
  }
];
const testimonials = [
  {
    "name": "Sarah Ahmed",
    "role": "Regular Customer",
    "image": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
    "rating": 5,
    "text": "Absolutely love the food quality! Ordering is simple, delivery is quick and everything arrives fresh. Crave has become my favourite food destination."
  },
  {
    "name": "Daniel Rahman",
    "role": "Food Lover",
    "image": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
    "rating": 5,
    "text": "The restaurant choices are amazing. I can find everything from delicious burgers to authentic biryani in one place. Highly recommended!"
  },
  {
    "name": "Nusrat Jahan",
    "role": "Happy Customer",
    "image": "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=150",
    "rating": 5,
    "text": "The desserts are incredible! I also love how easy it is to browse restaurants and compare their menus. A really enjoyable experience."
  }
];
const siteConfig = {name:'Crave',tagline:'Good Food. Good Mood.',currency:'৳',deliveryFee:60,taxRate:0.05,freeDeliveryMinimum:1000,minimumOrder:100,supportEmail:'hello@cravefood.com',supportPhone:'+880 1700-000000',address:'Dhaka, Bangladesh'};
