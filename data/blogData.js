export const blogs = [
  {
    slug: "experiential-things-to-do-in-bhimtal",
    title: "Experiential Things to Do in Bhimtal",
    excerpt:
      "Bhimtal is full of fun experiences, no matter if you are going solo or staying in your hotel with your kids.",
    image: "/assets/images/conference-blogs1.png",
    intro:
      "Bhimtal is a calm lake town with mountain views, forest trails and easy outdoor experiences. Whether the plan is a family holiday, a quick weekend break or a slower stay, the town keeps every day close to nature.",
    sections: [
      {
        title: "Trekking and Hiking",
        body:
          "The trails around Bhimtal move through pine forests, quiet village paths and viewpoints that open towards the lake. Morning walks are especially rewarding, while short guided hikes work well for families and first-time visitors.",
        images: ["/assets/images/conference-blogs2.png", "/assets/images/conference-blogs3.png"],
      },
      {
        title: "Fishing and Boating",
        body:
          "The lake is the centre of Bhimtal's relaxed rhythm. Boating gives travellers a gentle way to enjoy the hills from the water, and fishing spots around the lake make the town a simple retreat for slow afternoons.",
        images: ["/assets/images/conference-blogs4.png", "/assets/images/conference-blogs5.png"],
      },
      {
        title: "Stargazing and Camping",
        body:
          "Clear evenings in Bhimtal are ideal for sitting outdoors, watching the sky and enjoying a bonfire-style mountain night. Camps and open lawns near the town make the experience easy to add to a weekend itinerary.",
        images: ["/assets/images/conference-blogs6.png", "/assets/images/conference-blogs7.png"],
      },
      {
        title: "Picnic",
        body:
          "Bhimtal has several quiet corners for a day picnic, from lakeside spots to shaded forest clearings. Pack light, keep the schedule open and let the weather decide how long you stay.",
        images: ["/assets/images/conference-blogs8.png", "/assets/images/conference-blogs9.png"],
      },
      {
        title: "Dirt Biking and Paragliding",
        body:
          "For travellers who want more adventure, nearby routes and activity operators offer dirt biking and paragliding experiences. These activities are best planned with local guidance and clear weather conditions.",
        images: ["/assets/images/hotels-in-hills.png", "/assets/images/weekend-getaway-hotels.png"],
      },
    ],
  },
  {
    slug: "the-alluring-poovar-island",
    title: "The Alluring Poovar Island",
    excerpt:
      "Poovar makes you instantly fall in love with the spectacular beauty of golden sand and exotic wildlife.",
    image: "/assets/images/conference-blogs2.png",
  },
  {
    slug: "workation-destinations-in-india",
    title: "Workation Destinations in India",
    excerpt:
      "Without compromising on your working commitments, you can enjoy a mountain top and listen to those beautiful.",
    image: "/assets/images/conference-blogs3.png",
  },
  {
    slug: "food-trail-through-north-east-india",
    title: "Food Trail Through North East India",
    excerpt:
      "A list of dishes that you absolutely cannot miss during your visit to the spellbinding northeastern part of India.",
    image: "/assets/images/conference-blogs4.png",
  },
  {
    slug: "places-to-visit-in-maharashtra-this-monsoon",
    title: "Places to Visit in Maharashtra This Monsoon",
    excerpt: "Here are a few places in Maharashtra that absolutely need to be at the top of your list.",
    image: "/assets/images/conference-blogs5.png",
  },
  {
    slug: "following-the-food-trail-in-gujarat",
    title: "Following the Food Trail in Gujarat",
    excerpt:
      "Gujarati cuisine is well-known all over the world. Dishes like Dhokla, Khaman and Thepla have enjoyed recognition.",
    image: "/assets/images/conference-blogs6.png",
  },
  {
    slug: "experience-mashobra-with-marigold-sarovar-portico",
    title: "Experience Mashobra with Marigold Sarovar Portico",
    excerpt: "Marigold Sarovar Portico gives our patrons an incredible stay in Mashobra, because...",
    image: "/assets/images/conference-blogs7.png",
  },
  {
    slug: "hidden-gems-of-andhra-pradesh-that-you-must-visit",
    title: "Hidden Gems of Andhra Pradesh that you Must Visit",
    excerpt: "A rich tourist state located in India's south-east coast amongst religion, Andhra...",
    image: "/assets/images/conference-blogs8.png",
  },
  {
    slug: "rajasthan-a-unique-summer-destination-in-india",
    title: "Rajasthan - A Unique Summer Destination in India",
    excerpt: "In this blog, we list some places to visit in Rajasthan in summer which can...",
    image: "/assets/images/conference-blogs9.png",
  },
  {
    slug: "best-places-to-visit-in-india",
    title: "Best Places to Visit in India",
    excerpt: "Explore some of the most beautiful destinations across India for your next holiday.",
    image: "/assets/images/conference-blogs1.png",
  },
  {
    slug: "best-weekend-getaways",
    title: "Best Weekend Getaways",
    excerpt: "Discover amazing weekend getaway destinations perfect for a short and relaxing break.",
    image: "/assets/images/conference-blogs2.png",
  },
  {
    slug: "unique-travel-experiences",
    title: "Unique Travel Experiences",
    excerpt: "Make your next trip memorable with these unique and exciting travel experiences.",
    image: "/assets/images/conference-blogs3.png",
  },
];

const fallbackSections = [
  {
    title: "Plan Your Stay",
    body:
      "Choose a destination that matches the pace of your trip, then keep enough time for local food, nearby sights and quiet hours at the hotel.",
  },
  {
    title: "Local Experiences",
    body:
      "The best journeys are shaped by small local moments. Add a market visit, a guided walk or a regional meal to make the stay feel more connected to the place.",
  },
  {
    title: "Travel Tips",
    body:
      "Book early during weekends and holidays, check local weather before you travel and keep one flexible day for experiences you discover after arrival.",
  },
];

export function getBlogBySlug(slug) {
  const blog = blogs.find((item) => item.slug === slug);
  if (!blog) return null;

  return {
    ...blog,
    intro:
      blog.intro ||
      `${blog.title} brings together destination ideas, stay inspiration and simple planning notes for your next Sarovar Hotels journey.`,
    sections:
      blog.sections ||
      fallbackSections.map((section, index) => ({
        ...section,
        images: [
          `/assets/images/conference-blogs${(index % 9) + 1}.png`,
          `/assets/images/conference-blogs${((index + 3) % 9) + 1}.png`,
        ],
      })),
  };
}

export function getRelatedBlogs(slug, count = 3) {
  return blogs.filter((blog) => blog.slug !== slug).slice(0, count);
}

export const blog = blogs;
