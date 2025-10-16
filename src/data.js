// ✅ Correct Image Imports
import im1 from "./assets/im1.jpg"
import im2 from "./assets/im2.jpeg"
import im3 from "./assets/im3.jpeg"

import b1 from "./assets/b1.jpg"
import b2 from "./assets/b2.jpeg" // ✅ fixed extension typo (.jp2g → .jpeg)
import b3 from "./assets/b3.jpeg"
import b4 from "./assets/b4.jpg"
import b5 from "./assets/b5.jpeg"
import b6 from "./assets/b6.jpg"
import b7 from "./assets/b7.jpg"
import b8 from "./assets/b8.jpeg"
import b9 from "./assets/b9.jpeg"
import b10 from "./assets/b10.jpg"

// ✅ Navigation Links
export const nav = [
  { id: 1, text: "home", url: "/" },
  { id: 2, text: "about", url: "/about" },
  { id: 3, text: "blog", url: "/blog" },
  { id: 4, text: "contact", url: "/contact" },
];

// ✅ Category Data
export const category = [
  {
    id: 1,
    category: "Nature",
    title: "Explore green forests, chase adventures beyond the horizon, enjoy thrilling games, dive into the deep sea, discover hidden gems, taste authentic cuisines, embrace serene landscapes, and make memories that last.",
    cover: b1,
  },
  {
    id: 2,
    category: "Travel",
    title: "Adventures await beyond the horizon",
    cover: b2,
  },
  {
    id: 3,
    category: "Sports",
    title: "Get active and enjoy the thrill of games",
    cover: b3,
  },
  {
    id: 4,
    category: "Fashion",
    title: "Trendy looks that inspire confidence",
    cover: b4,
  },
  {
    id: 5,
    category: "Technology",
    title: "Latest innovations shaping our world",
    cover: b5,
  },
  {
    id: 6,
    category: "Health",
    title: "Tips for a healthy and happy lifestyle",
    cover: b6,
  },
  {
    id: 7,
    category: "Photography",
    title: "Capture the moment, cherish the memory",
    cover: b7,
  },
  {
    id: 8,
    category: "Food",
    title: "Delicious recipes to satisfy your taste buds",
    cover: b8,
  },
];
// ✅ Blog Data
export const blog = [
  {
    id: 1,
    title: "POST NO.1 CONTAINING A YOUTUBE VIDEO",
    desc: `Quisque at tellus nec magna viverra euismod. Maecenas lobortis, nisl et sodales blandit, neque mi ullamcorper eros, id efficitur ex velit in ante. 
Suspendisse elementum congue lacus quis gravida. Nunc eu hendrerit risus. Quisque blandit, orci non maximus vulputate, ligula ante ornare enim, ac interdum 
lorem leo varius mauris. Aliquam non sem vel orci malesuada sagittis. Vivamus id ullamcorper tellus. Curabitur at sapien non orci tempus efficitur. 
Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Integer ut sapien ut sapien lacinia fringilla. Mauris nec ligula 
non sapien fringilla dignissim. Donec ac felis nec lectus fermentum pulvinar. Suspendisse potenti. Donec vitae lectus velit. Sed eu dolor ut eros porta laoreet. 
Ut nec est quis lacus tempus tincidunt. Nullam et risus vel justo sollicitudin laoreet. Etiam at magna a dolor tincidunt consequat. Cras et metus vitae 
lacus suscipit lacinia. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.`,
    category: "Nature",
    cover: b1,
    date: "APRIL 05, 2018",
  },
  {
    id: 2,
    title: "JUPITER IS FULL OF WATERFALLS SO EARLY",
    desc: `Vestibulum suscipit nibh sed odio pharetra, condimentum lacinia nisi varius. Ut ac ornare diam. Suspendisse vitae quam risus. Nullam ac velit nec erat 
fermentum consectetur. Cras eget lorem nec magna suscipit commodo. Sed at ligula non elit sollicitudin consequat. Phasellus fringilla tellus in purus 
cursus, at viverra mauris placerat. Mauris rhoncus sapien non eros lacinia, sit amet suscipit libero tempor. Sed sit amet sapien vitae urna fermentum tincidunt. 
Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi. Proin eu arcu ut metus fringilla posuere. 
Suspendisse potenti. Nam eu urna a neque porttitor blandit. Sed vitae felis ac turpis bibendum ullamcorper. Morbi commodo quam id metus dapibus, nec feugiat leo ultrices. 
Quisque quis metus at nunc venenatis pharetra. Nulla porttitor est non risus efficitur, sit amet placerat purus sagittis.`,
    category: "Nature",
    cover: b2,
    date: "MARCH 15, 2018",
  },
  {
    id: 3,
    title: "START YOUR CUP ON TABLE OF THAT",
    desc: `Duis rutrum eu tortor et efficitur. Nulla ac consequat leo. Ut vestibulum mattis est eu volutpat. Mauris sed tortor vitae risus luctus consectetur. 
Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Sed eget turpis eget odio finibus lobortis. Vivamus vitae justo a 
leo finibus tincidunt. Nam at sapien id libero elementum venenatis. Suspendisse potenti. Curabitur nec urna id elit pretium dignissim. Pellentesque habitant morbi 
tristique senectus et netus et malesuada fames ac turpis egestas. Aenean pretium, nibh eget congue pretium, erat turpis laoreet neque, sed fermentum odio urna ac justo. 
Nam vitae ex ut libero cursus pretium. Donec eu magna nec purus posuere consequat. Integer at magna non neque commodo tempus. Aliquam erat volutpat. Integer eget 
odio vel ligula pharetra fermentum. Morbi consequat libero in quam pulvinar, vitae feugiat sapien hendrerit.`,
    category: "Sports",
    cover: b3,
    date: "MARCH 15, 2018",
  },
  {
    id: 4,
    title: "STYLE YOUR CUP ON TABLE LIKE THAT",
    desc: `A dictionary of over 200 Latin words is combined with model sentence structures to generate Lorem Ipsum which looks reasonable. 
The generated text is free from repetition and creates a natural flow. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis fermentum est ac tortor laoreet, 
ut gravida nisi convallis. Nullam vel lectus a sapien consequat dignissim. Integer ut magna in turpis hendrerit malesuada. Aliquam erat volutpat. Cras tincidunt 
justo a magna viverra, et ultricies ligula facilisis. Suspendisse potenti. Sed non augue nec lectus feugiat fermentum. Vestibulum ante ipsum primis in faucibus orci 
luctus et ultrices posuere cubilia curae; Etiam ut nisl eu justo sodales convallis. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. 
Sed sit amet orci sed lorem consectetur lacinia. Vivamus euismod lorem ut augue convallis, sed scelerisque ligula faucibus. Donec auctor felis sed sapien imperdiet, nec pharetra sapien elementum.`,
    category: "Fashion",
    cover: b4,
    date: "FEBRUARY 20, 2018",
  },
  {
    id: 5,
    title: "SMART TYPE OF GAMING WITH CO-OP",
    desc: `It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. 
The generated text is therefore always free from repetition. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, 
totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas 
sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum 
quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.`,
    category: "Sports",
    cover: b5,
    date: "FEBRUARY 20, 2018",
  },
  {
    id: 6,
    title: "TEACH YOUR DRAGON HOW TO FLY",
    desc: `Magnis modipsae que lib voloratati andigen daepedor quiate ut reporemni aut labor. Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
Vestibulum luctus orci nec ex tincidunt, ut feugiat ipsum hendrerit. Aliquam erat volutpat. Sed sed sem vitae ligula convallis aliquet. 
Praesent laoreet urna at ex vulputate, a sollicitudin arcu convallis. Ut nec massa eu arcu iaculis dictum. Quisque non odio vel eros placerat facilisis. 
Fusce vitae mauris in urna viverra efficitur. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Integer congue 
nunc vitae erat consectetur, in hendrerit ipsum vestibulum. Vivamus fermentum sapien sed sapien dictum, ut porta nulla gravida. Curabitur ac felis non neque 
dignissim tincidunt. Sed bibendum libero sit amet nisi venenatis, sed finibus justo imperdiet.`,
    category: "Fashion",
    cover: b6,
    date: "FEBRUARY 20, 2018",
  },
  {
    id: 7,
    title: "TEACH YOUR DRAGON HOW TO FLY",
    desc: `Doloreiur qui commolu ptatemp dolupta orem retibusam emnis et consent accullignis lomnus. Cras sagittis, justo ac pharetra vehicula, enim velit luctus 
lectus, non hendrerit neque sapien in nulla. Sed in mi at magna cursus venenatis. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; 
Mauris fermentum, erat eget ullamcorper lacinia, velit nisl blandit elit, at convallis sapien metus in purus. Proin pharetra diam ac nisl pharetra tincidunt. 
Fusce feugiat orci vitae purus ultricies, at facilisis purus elementum. Integer et elit non lorem consequat aliquam. Suspendisse potenti. Nullam sed elit 
tristique, consequat magna ut, finibus libero. Curabitur vel lectus vel lorem gravida dapibus. Maecenas volutpat purus a orci scelerisque, sed dictum sapien cursus.`,
    category: "Fashion",
    cover: b7,
    date: "FEBRUARY 20, 2018",
  },
  {
    id: 8,
    title: "TEACH YOUR DRAGON HOW TO FLY",
    desc: `Magnis modipsae que lib voloratati andigen daepedor quiate ut reporemni aut labor. Sed ut perspiciatis unde omnis iste natus error sit voluptatem 
accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. 
Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. 
Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit. Curabitur sit amet massa nec metus tempor sollicitudin. 
Vestibulum in purus ut nisi malesuada hendrerit. Morbi vel arcu nec odio cursus tincidunt. Proin facilisis magna non sapien ullamcorper fermentum. 
Praesent a purus ac magna sollicitudin tristique.`,
    category: "Fashion",
    cover: b8,
    date: "FEBRUARY 20, 2018",
  },
  {
    id: 9,
    title: "TEACH YOUR DRAGON HOW TO FLY",
    desc: `Laceaque quiae sitiorem ut restibusaes es tumquam core posae volor remped modis volor. Donec eu urna ac justo convallis fermentum. 
Sed gravida lacus sed justo vestibulum, id feugiat arcu fermentum. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. 
Mauris sit amet sapien vel tortor cursus placerat. Etiam at magna id magna porta efficitur. Proin ut erat eu metus venenatis fermentum. 
Sed dictum nisl in est tincidunt, ut finibus lectus lacinia. Integer tincidunt nunc sed arcu consectetur, sed consequat magna fermentum. 
Suspendisse potenti. Donec vitae nisl id justo viverra ullamcorper. Aliquam erat volutpat. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae;`,
    category: "Fashion",
    cover: b9,
    date: "FEBRUARY 20, 2018",
  },
  {
    id: 10,
    title: "TEACH YOUR DRAGON HOW TO FLY",
    desc: `Doloreiur qui commolu ptatemp dolupta orem retibusam emnis et consent accullignis lomnus. Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Sed nec justo a nulla tincidunt efficitur. 
Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Ut fermentum, sapien nec mollis malesuada, 
nisi erat tempor ex, non fermentum nisl magna non purus. Sed efficitur urna a velit efficitur, ac commodo ligula fringilla. 
Integer nec turpis in neque commodo porta. Cras dapibus magna sed eros fermentum, sed gravida ipsum facilisis. 
Suspendisse eu metus vitae eros bibendum sagittis. Curabitur feugiat purus id lorem blandit, id pretium ipsum convallis.`,
    category: "Fashion",
    cover: b10,
    date: "FEBRUARY 20, 2018",
  },

  // 🆕 Added Posts
  {
    id: 11,
    title: "THE MYSTERY OF JUPITER’S STORMS",
    desc: `Jupiter’s atmosphere continues to fascinate scientists with its giant storms and dynamic cloud formations. Recent observations have revealed 
water and ammonia interactions driving these phenomena. These swirling tempests, visible even from small telescopes, remind us of the planet’s powerful 
and unpredictable nature. Researchers are now studying how lightning activity within these storms affects the planet’s magnetic field and overall energy balance.`,
    category: "Science",
    cover: b2,
    date: "MARCH 25, 2018",
  },
  {
    id: 12,
    title: "FASHION IN THE DIGITAL AGE",
    desc: `The fashion industry is embracing digital technology like never before. From AI-generated designs to virtual fitting rooms, innovation is reshaping 
how we perceive and consume fashion. Designers are using 3D modeling tools to reduce waste, while influencers leverage social media to redefine trends. 
This transformation reflects not just style but sustainability — the future of fashion is virtual, personalized, and planet-friendly.`,
    category: "Fashion",
    cover: b4,
    date: "APRIL 10, 2018",
  },
];
