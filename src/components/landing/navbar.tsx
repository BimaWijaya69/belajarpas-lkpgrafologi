"use client";

import StaggeredMenu from "@/components/StaggeredMenu";

const menuItems = [
  { label: "Beranda", ariaLabel: "Ke beranda", link: "#" },
  { label: "Masalah", ariaLabel: "Ke bagian masalah", link: "#masalah" },
  { label: "Manfaat", ariaLabel: "Ke bagian manfaat", link: "#manfaat" },
  {
    label: "Cara Kerja",
    ariaLabel: "Ke bagian cara kerja",
    link: "#cara-kerja",
  },
];

export default function Navbar() {
  return (
    <StaggeredMenu
      position="right"
      isFixed={true}
      items={menuItems}
      displaySocials={false}
      displayItemNumbering={true}
      menuButtonColor="#1e1b4b"
      openMenuButtonColor="#1e1b4b"
      colors={["#ddd6fe", "#8b5cf6"]}
      accentColor="#7c3aed"
      logoUrl="/logo.svg"
    />
  );
}
