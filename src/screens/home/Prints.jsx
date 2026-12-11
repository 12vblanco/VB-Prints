// Every print image is turned into AVIF/WebP at 340px and 680px wide at build time.
const images = import.meta.glob("../../assets/prints/*.jpg", {
  query: { w: "340;680", format: "avif;webp", as: "picture" },
  import: "default",
  eager: true,
});
const img = (file) => images[`../../assets/prints/${file}`];

const NOTE =
  "\n\nPrints cannot be scaled as they are printed directly from the wood block.\nOther colours of ink and paper available on request.";

export const products = [
  {
    id: "CupressusXleylandiiA1",
    name: "Cupressus x leylandii",
    format: "A1 paper (594 x 841 mm)",
    description:
      "Print of a section of a Leyland Cypress tree with a crack between the two main stems.\n\nPrint 505 x 675 mm approx.\nPaper (594 x 841 mm)" +
      NOTE,
    story:
      "This Cypress was growing, leaning against a fence in a back garden in the town of Musselburgh, Scotland.\n\nIt was about 18 metres high and had a large fracture between the two main stems produced by the wind hitting the crown.\n\nWhen this tree grew taller than the building that was sheltering it, the wind started hitting it directly. Because the tree had never had to endure similar stress before, it had not grown resistance and it cracked easily.",
    img: img("leylandii-2x.jpg"),
  },
  {
    id: "PrunusSerrulataKanzanA2",
    name: "Prunus serrulata 'Kanzan'",
    format: "A2 paper (420 x 594 mm)",
    description:
      "Print of a section of the main stem of a Cherry Tree with large decay pockets.\n\nPrint 320 x 350 mm approx.\nPaper (420 x 594 mm)" +
      NOTE,
    story:
      "This flowering cherry tree hybrid was first developed for its blossom in Japan during the Tokugawa period (1600 - 1800).\n\nIt used to grow in Musselburgh, Scotland, on a grass lawn, and it was often damaged by lawn mowers and other machinery. This allowed a decay fungus to enter the hardwood and produce a vertical column of decay, represented by the empty space in the lower half of the print.\n\nThe base of the tree became unstable and the tree was felled for safety.",
    img: img("cherry_dec-2x.jpg"),
  },
  {
    id: "FraxinusExcelsiorA4",
    name: "Fraxinus excelsior (branch)",
    format: "A4 paper (297 x 210 mm)",
    description:
      "Print of a section of the branch of an Ash Tree. Gold ink on black paper.\n\nPrint 126 x 137 mm approx.\nPaper (297 x 210 mm)" +
      NOTE,
    story:
      "This branch of an Ash Tree belonged to a specimen growing in Haddington, Scotland.\n\nThe eccentric ring growth shows the effect of compression and tension in wood. The narrower rings are the product of gravity pressing down on the bottom of the branch, while the top is pulled down and stretched, producing wider rings.\n\nThis same effect can be observed in leaning trees.",
    img: img("ash__gold-2x.jpg"),
  },
  {
    id: "AcerPseudoplatanusA1",
    name: "Acer pseudoplatanus",
    format: "A1 paper (594 x 841 mm)",
    description:
      "Large section of the trunk of a Sycamore tree hand-printed on A1 paper.\n\nPrint 532 x 583 mm approx.\nPaper (594 x 841 mm)" +
      NOTE,
    story:
      "This is a large section of the trunk of a Sycamore tree that was growing on the bank of the river Tyne in Haddington, Scotland.\n\nA very tall old tree, it had lost some capacity to fight fungal invasion due to its age and size, and finally succumbed to colonisation of the lower stem by Polyporus squamosus (Dryad's Saddle).\n\nThis common fungus produces white rot that makes the wood brittle by consuming the lignin in the cells, removing rigidity.",
    img: img("sycamore__green-2x.jpg"),
  },
  {
    id: "AcerPlatanoidesA2",
    name: "Acer platanoides",
    format: "A2 paper (420 x 594 mm)",
    description:
      "Section of Norway Maple on A2 white paper, printed with metallic gold ink.\n\nPrint 310 x 385 mm approx.\nPaper (420 x 594 mm)" +
      NOTE,
    story:
      "This Norway Maple was growing in a park in the town of Musselburgh, Scotland.\n\nThe lower half of the trunk had a large decay pocket from an old wound, possibly the product of vandalism.\n\nThe main canopy fork had also developed a crack and, due to its proximity to a play area, the tree was felled.",
    img: img("acer__gold-2x.jpg"),
  },
  {
    id: "PseudotsugaMenziesiiA1",
    name: "Pseudotsuga menziesii",
    format: "A1 paper (594 x 841 mm)",
    description:
      "The rings of the main stem of a Douglas Fir with marks from the growth of the side branches.\n\nPrint 410 x 410 mm approx.\nPaper (594 x 841 mm)" +
      NOTE,
    story:
      "A Douglas Fir from Gifford, Scotland.\n\nThese trees owe their name to David Douglas, a botanist who introduced them to the UK in 1827.\n\nThis one in particular was a very tall tree growing in a narrow space between a house and a public school.\n\nThe crown was showing advanced signs of dieback and it was removed due to safety concerns.",
    img: img("douglas__black-2x.jpg"),
  },
  {
    id: "PrunusSerrulataA2",
    name: "Prunus serrulata",
    format: "A2 paper (420 x 594 mm)",
    description:
      "A Cherry Tree’s fork with a heart shaped wound produced by fungal rot.\n\nPrint 320 x 390 mm approx.\nPaper (420 x 594 mm)" +
      NOTE,
    story:
      "Another cherry tree originally from east Asia; mainly Japan, China and Korea. This specimen lived in Dunbar, Scotland.\n\nThis print represents a section of the tree's main fork, and the heart shaped gap seen between the two stems is the result of colonisation by wood decaying fungi.\n\nThis amount of decay and several cracks in the stem, together with its proximity to a public footpath, were the main reasons the tree was removed.",
    img: img("cherry__multi-2x.jpg"),
  },
  {
    id: "FraxinusExcelsiorA2",
    name: "Fraxinus excelsior",
    format: "A2 paper (420 x 594 mm)",
    description:
      "An Ash Tree print with an off-centre core produced by the tree leaning heavily.\n\nPrint 300 x 310 mm approx.\nPaper (420 x 594 mm)" +
      NOTE,
    story:
      "A cross section of an Ash Tree, once more from the town of Musselburgh in Scotland.\n\nThis tree was leaning heavily over a footpath and this lean is what produced the eccentric ring growth we can observe in the print. The portion of the rings growing closer together corresponds with the side where the weight of the tree was compressing the wood.\n\nIn this case the tree also showed signs of root-plate instability and it was taken down for safety.",
    img: img("ash__round-2x.jpg"),
  },
  {
    id: "PrunusAviumA2",
    name: "Prunus avium",
    format: "A2 paper (420 x 594 mm)",
    description:
      "Section of a stem of a Wild Cherry Tree using black and red ink together.\n\nPrint 260 x 305 mm approx.\nPaper (420 x 594 mm)" +
      NOTE,
    story:
      "Wild cherry, or gean, from North Berwick, Scotland.\n\nThis tree species is in the same family as common roses, and it is of great importance for wildlife due to the fruits it produces.\n\nThis specimen was felled after it died off for no apparent reason while it had been growing on a grass area near the Lodge Grounds in North Berwick.",
    img: img("cherry_cracked-2x.jpg"),
  },
];
