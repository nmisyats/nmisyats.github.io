import wacv from "../assets/publications/wacv.webp";
import swapper from "../assets/publications/swapper.webp";
import ml4ps from "../assets/publications/ml4ps.webp";
import astrograd from "../assets/publications/astrograd.webp";
import eps from "../assets/publications/eps.webp";
import icuas from "../assets/publications/icuas.webp";
import arith from "../assets/publications/arith.webp";

export const publications = [
  {
    title: "Spatiotemporal Reconstruction of Auroral Precipitations Using Neural Fields",
    authors: [
      { name: "Nazar Misyats", isMe: true },
      { name: "Mizuki Fukizawa" },
      { name: "Yoshimasa Tanaka" },
      { name: "Satoshi Ikehata" },
    ],
    conference: "To appear at WACV 2027",
    image: wacv,
    alt: "Reconstructed auroral energy flux maps at three times, compared with G-ACT",
    links: [
      {
        label: "PDF",
        href: "https://arxiv.org/pdf/2611.19757",
        icon: "fa-solid fa-file-pdf",
      },
    ],
  },
  {
    title: "SWAPPER: Dynamic Operand Swapping in Non-Commutative Approximate Circuits for Online Error Reduction",
    authors: [
      { name: "Marcello Traiola" },
      { name: "Nazar Misyats", isMe: true },
      { name: "Silviu-Ioan Filip" },
      { name: "Remi Garcia" },
      { name: "Angeliki Kritikakou" },
    ],
    conference: "To appear at ASP-DAC 2027",
    image: swapper,
    alt: "Image of an elephant compressed with an approximate circuit, without and with SWAPPER",
    links: [
      {
        label: "PDF",
        href: "https://arxiv.org/pdf/2503.02608",
        icon: "fa-solid fa-file-pdf",
      },
    ],
  },
  {
    title: "A Conditional Normalizing Flow Prior for Auroral Electron Energy Spectra",
    authors: [
      { name: "Nazar Misyats", isMe: true },
      { name: "Mizuki Fukizawa" },
      { name: "Yoshimasa Tanaka" },
      { name: "Satoshi Ikehata" },
    ],
    conference: "To appear at ML4PS Workshop 2026",
    image: ml4ps,
    alt: "Auroral electron energy spectra by magnetic latitude, data compared with flow samples",
    links: [
      {
        label: "PDF",
        href: "https://arxiv.org/pdf/2611.40211",
        icon: "fa-solid fa-file-pdf",
      },
      {
        label: "GitHub",
        href: "https://github.com/nmisyats/aurora-cnf",
        icon: "fa-brands fa-github",
      },
    ],
  },
  {
    title: "astrograd: A Modular, Differentiable Astrodynamics Library for Massively Parallel Simulations and Code Generation",
    authors: [
      { name: "Valentin Preda" },
      { name: "Nazar Misyats", isMe: true },
      { name: "Frederik Markus" },
      { name: "Lorenzo Capra" },
    ],
    conference: "ESA GNC & ICATT 2026",
    image: astrograd,
    alt: "Thousands of simulated satellites above Europe with the astrograd logo",
    links: [
      {
        label: "PDF",
        href: "https://www.esa-gnc.eu/papers-open/sevilla2026/046.pdf",
        icon: "fa-solid fa-file-pdf",
      },
      {
        label: "Project",
        href: "https://astrograd.space-codev.org/astrograd/",
        icon: "fa-solid fa-globe",
      },
      {
        label: "DOI",
        href: "https://doi.org/10.5270/esa-gnc-icatt-2026-046",
        icon: "fa-solid fa-link",
      },
    ],
  },
  {
    title: "Fast and Scalable Reconstruction of Auroral Electron Flux Using Neural Implicit Functions",
    authors: [
      { name: "Nazar Misyats", isMe: true },
      { name: "Yoshimasa Tanaka" },
      { name: "Satoshi Ikehata" },
    ],
    conference: "Earth, Planets and Space 2026",
    image: eps,
    alt: "3D reconstruction of the electron density of an aurora",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/nmisyats/aurora",
        icon: "fa-brands fa-github",
      },
      {
        label: "DOI",
        href: "https://doi.org/10.1186/s40623-026-02484-x",
        icon: "fa-solid fa-link",
      },
    ],
  },
  {
    title: "Embedded Safe Reactive Navigation for Multirotors Systems using Control Barrier Functions",
    authors: [
      { name: "Nazar Misyats", isMe: true },
      { name: "Marvin Harms" },
      { name: "Morten Nissov" },
      { name: "Martin Jacquet" },
      { name: "Kostas Alexis" },
    ],
    conference: "ICUAS 2025",
    image: icuas,
    alt: "Trajectory of a multirotor avoiding obstacles in a point cloud of a hallway",
    links: [
      {
        label: "PDF",
        href: "https://arxiv.org/pdf/2504.15850",
        icon: "fa-solid fa-file-pdf",
      },
      {
        label: "GitHub",
        href: "https://github.com/ntnu-arl/PX4-CBF",
        icon: "fa-brands fa-github",
      },
      {
        label: "DOI",
        href: "https://doi.org/10.1109/icuas65942.2025.11007827",
        icon: "fa-solid fa-link",
      },
    ],
  },
  {
    title: "Range Extension with Supernormals for Mixed-Precision 8-bit DNN Training",
    authors: [
      { name: "Shing Wai Pun" },
      { name: "Bozhang Bao" },
      { name: "Silviu-Ioan Filip" },
      { name: "Guy Lemieux" },
      { name: "John V. Kim" },
      { name: "Nazar Misyats", isMe: true },
      { name: "Nirvik Pande" },
      { name: "Victor Ravain" },
      { name: "Robert Sherrick" },
    ],
    conference: "ARITH 2025",
    image: arith,
    alt: "Histograms of weights, activations and gradients during ResNet-20 training",
    links: [
      {
        label: "PDF",
        href: "https://www.arith2025.org/proceedings/215900a017.pdf",
        icon: "fa-solid fa-file-pdf",
      },
      {
        label: "DOI",
        href: "https://doi.org/10.1109/arith64983.2025.00013",
        icon: "fa-solid fa-link",
      },
    ],
  },
];
