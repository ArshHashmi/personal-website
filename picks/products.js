/* My Picks: every product on the site. Add one by copying an entry.

   name      product name
   brand     shown as the badge, e.g. "SUZUME"
   category  "tools", "car", "3d printing" or "tech/gear" (not shown right now)
   image     path from the site root; images/picks/placeholder.svg until there's a photo
   blurb     one short line on why you use it
   link      store or affiliate URL; leave "" and the button says "link coming soon"
   reel      Instagram reel URL; leave "" to hide the reel button and pop-up
   featured  true puts it first in its category and marks it "Top pick" */
window.PICKS = [
  {
    name: "3PCS Torque Wrench Set",
    brand: "SUZUME",
    category: "tools",
    image: "images/picks/suzume-torque-wrench-set.jpg",
    blurb: "1/4, 3/8 and 1/2 inch drive in one set, so it covers everything from spark plugs to lug nuts.",
    link: "https://link.amazon/B09qxH6go",
    reel: "",
    featured: false
  },
  {
    name: "Extra Long Flex Head Ratcheting Wrench Set",
    brand: "SUZUME",
    category: "tools",
    image: "images/picks/suzume-flex-head-ratcheting-wrench-set.jpg",
    blurb: "long handles and flex heads for the bolts a normal wrench can't reach.",
    link: "https://link.amazon/B05GN9vot",
    reel: "",
    featured: true
  },
  {
    name: "Ultra AI Smart Glasses",
    brand: "AIRYSS",
    category: "tech/gear",
    image: "images/picks/airyss-ultra.jpg",
    blurb: "a camera in the frame, so i can film my point of view hands-free while i work.",
    link: "https://airyss.com/products/airyss-ultra-ai-smart-glasses",
    reel: "",
    featured: true
  },
  {
    name: "Shade AI Smart Glasses",
    brand: "AIRYSS",
    category: "tech/gear",
    image: "images/picks/airyss-shade.jpg",
    blurb: "same idea with lenses you can tint by touch, so they work as sunglasses too.",
    link: "https://airyss.com/products/airyss-shade%E2%84%A2-ai-smart-glasses",
    reel: "",
    featured: false
  }
];
