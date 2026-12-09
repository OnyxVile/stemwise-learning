const raw = `Hydrogen,H,1.008;Helium,He,4.0026;Lithium,Li,6.94;Beryllium,Be,9.0122;Boron,B,10.81;Carbon,C,12.011;Nitrogen,N,14.007;Oxygen,O,15.999;Fluorine,F,18.998;Neon,Ne,20.180;Sodium,Na,22.990;Magnesium,Mg,24.305;Aluminium,Al,26.982;Silicon,Si,28.085;Phosphorus,P,30.974;Sulfur,S,32.06;Chlorine,Cl,35.45;Argon,Ar,39.948;Potassium,K,39.098;Calcium,Ca,40.078;Scandium,Sc,44.956;Titanium,Ti,47.867;Vanadium,V,50.942;Chromium,Cr,51.996;Manganese,Mn,54.938;Iron,Fe,55.845;Cobalt,Co,58.933;Nickel,Ni,58.693;Copper,Cu,63.546;Zinc,Zn,65.38;Gallium,Ga,69.723;Germanium,Ge,72.630;Arsenic,As,74.922;Selenium,Se,78.971;Bromine,Br,79.904;Krypton,Kr,83.798;Rubidium,Rb,85.468;Strontium,Sr,87.62;Yttrium,Y,88.906;Zirconium,Zr,91.224;Niobium,Nb,92.906;Molybdenum,Mo,95.95;Technetium,Tc,98;Ruthenium,Ru,101.07;Rhodium,Rh,102.91;Palladium,Pd,106.42;Silver,Ag,107.87;Cadmium,Cd,112.41;Indium,In,114.82;Tin,Sn,118.71;Antimony,Sb,121.76;Tellurium,Te,127.60;Iodine,I,126.90;Xenon,Xe,131.29;Caesium,Cs,132.91;Barium,Ba,137.33;Lanthanum,La,138.91;Cerium,Ce,140.12;Praseodymium,Pr,140.91;Neodymium,Nd,144.24;Promethium,Pm,145;Samarium,Sm,150.36;Europium,Eu,151.96;Gadolinium,Gd,157.25;Terbium,Tb,158.93;Dysprosium,Dy,162.50;Holmium,Ho,164.93;Erbium,Er,167.26;Thulium,Tm,168.93;Ytterbium,Yb,173.05;Lutetium,Lu,174.97;Hafnium,Hf,178.49;Tantalum,Ta,180.95;Tungsten,W,183.84;Rhenium,Re,186.21;Osmium,Os,190.23;Iridium,Ir,192.22;Platinum,Pt,195.08;Gold,Au,196.97;Mercury,Hg,200.59;Thallium,Tl,204.38;Lead,Pb,207.2;Bismuth,Bi,208.98;Polonium,Po,209;Astatine,At,210;Radon,Rn,222;Francium,Fr,223;Radium,Ra,226;Actinium,Ac,227;Thorium,Th,232.04;Protactinium,Pa,231.04;Uranium,U,238.03;Neptunium,Np,237;Plutonium,Pu,244;Americium,Am,243;Curium,Cm,247;Berkelium,Bk,247;Californium,Cf,251;Einsteinium,Es,252;Fermium,Fm,257;Mendelevium,Md,258;Nobelium,No,259;Lawrencium,Lr,266;Rutherfordium,Rf,267;Dubnium,Db,268;Seaborgium,Sg,269;Bohrium,Bh,270;Hassium,Hs,277;Meitnerium,Mt,278;Darmstadtium,Ds,281;Roentgenium,Rg,282;Copernicium,Cn,285;Nihonium,Nh,286;Flerovium,Fl,289;Moscovium,Mc,290;Livermorium,Lv,293;Tennessine,Ts,294;Oganesson,Og,294`
const NG = [2, 10, 18, 36, 54, 86, 118], HAL = [9, 17, 35, 53, 85, 117], AL = [3, 11, 19, 37, 55, 87], AE = [4, 12, 20, 38, 56, 88]
const MD = [5, 14, 32, 33, 51, 52], NM = [1, 6, 7, 8, 15, 16, 34], PT = [13, 31, 49, 50, 81, 82, 83, 84, 113, 114, 115, 116]
const category = z => NG.includes(z) ? 'noble gas' : HAL.includes(z) ? 'halogen' : AL.includes(z) ? 'alkali metal'
  : AE.includes(z) ? 'alkaline earth metal' : MD.includes(z) ? 'metalloid' : NM.includes(z) ? 'nonmetal'
  : PT.includes(z) ? 'post-transition metal' : z >= 57 && z <= 71 ? 'lanthanide' : z >= 89 && z <= 103 ? 'actinide' : 'transition metal'
// [row, column] in the 18-column table; rows 9 and 10 hold the lanthanides and actinides
export const pos = z => {
  if (z === 1) return [1, 1]; if (z === 2) return [1, 18]
  if (z <= 4) return [2, z - 2]; if (z <= 10) return [2, z + 8]
  if (z <= 12) return [3, z - 10]; if (z <= 18) return [3, z]
  if (z <= 36) return [4, z - 18]; if (z <= 54) return [5, z - 36]
  if (z <= 56) return [6, z - 54]; if (z <= 71) return [9, z - 54]
  if (z <= 86) return [6, z - 68]
  if (z <= 88) return [7, z - 86]; if (z <= 103) return [10, z - 86]
  return [7, z - 100]
}
const period = z => z <= 2 ? 1 : z <= 10 ? 2 : z <= 18 ? 3 : z <= 36 ? 4 : z <= 54 ? 5 : z <= 86 ? 6 : 7
const order = [[1,2],[2,2],[2,6],[3,2],[3,6],[4,2],[3,10],[4,6],[5,2],[4,10],[5,6],[6,2],[4,14],[5,10],[6,6],[7,2],[5,14],[6,10],[7,6]]
const OV = { 24: [2,8,13,1], 29: [2,8,18,1], 41: [2,8,18,12,1], 42: [2,8,18,13,1], 44: [2,8,18,15,1], 45: [2,8,18,16,1],
  46: [2,8,18,18], 47: [2,8,18,18,1], 57: [2,8,18,18,9,2], 58: [2,8,18,19,9,2], 64: [2,8,18,25,9,2], 78: [2,8,18,32,17,1],
  79: [2,8,18,32,18,1], 89: [2,8,18,32,18,9,2], 90: [2,8,18,32,18,10,2], 91: [2,8,18,32,20,9,2], 92: [2,8,18,32,21,9,2],
  93: [2,8,18,32,22,9,2], 96: [2,8,18,32,25,9,2], 103: [2,8,18,32,32,8,3] }
export const shellsOf = z => {
  if (OV[z]) return OV[z]
  const s = []; let left = z
  for (const [n, c] of order) { const t = Math.min(c, left); s[n - 1] = (s[n - 1] || 0) + t; left -= t; if (!left) break }
  return s
}
export const elements = raw.split(';').map((r, i) => {
  const [name, symbol, mass] = r.split(','), z = i + 1, [row, col] = pos(z)
  return { z, name, symbol, mass: +mass, category: category(z), row, col, period: period(z), group: row <= 7 ? col : null,
    shells: shellsOf(z), unstable: z === 43 || z === 61 || (z >= 84 && ![90, 91, 92].includes(z)) }
})
