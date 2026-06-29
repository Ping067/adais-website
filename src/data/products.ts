import imgKmMfp from "@/assets/product-km-mfp.jpg";
import imgKmColor from "@/assets/product-km-color.jpg";
import imgKmBw from "@/assets/product-km-bw.jpg";
import imgHpMfp from "@/assets/product-hp-mfp.jpg";
import imgRiso from "@/assets/product-riso.jpg";
import imgCopier from "@/assets/product-copier.jpg";
import C226i from "@/assets/C226i.png";
import C287i from "@/assets/C287i.png";
import C360i from "@/assets/C360i.png";
import C361i from "@/assets/C361i.png";
import C751i from "@/assets/C751i.png";
import Bz165en from "@/assets/165en.png";
import Bz225i from "@/assets/225i.png";
import Bz227i from "@/assets/227i.png"
import Bz306i from "@/assets/306i.png"
import Bz287 from "@/assets/287.png"
import Bz360i from "@/assets/360i.png"
import Bz751i from "@/assets/751i.png"
import Bz950i from "@/assets/950i.png"
import C3351i from "@/assets/C3351i.png"
import C4051i from "@/assets/C4051i.png"
import Bz4751i from "@/assets/C4751i.png"
import Bz5021i from "@/assets/C5021i.png"
import Bz4221i from "@/assets/C4221i.png"
import APT from "@/assets/AP2100.png"
import APS1 from "@/assets/APS7136.png"
import APS2 from "@/assets/APS6272P.png"
import C14010S from "@/assets/C14010S.png"
import C84HC from "@/assets/C84HC.png"
import C4080 from "@/assets/C4080.png"
import C7100E from "@/assets/C7100E.png"
import C14000 from "@/assets/C14000.png"
import T650 from "@/assets/T650.png"
import T65024 from "@/assets/T65024.png"
import T83024 from "@/assets/T83024.png"
import T908 from "@/assets/T908.png"
import Z624 from "@/assets/Z624.png"
import Z644S from "@/assets/Z644S.png"
import Z644D from "@/assets/Z644D.png"
import T858 from "@/assets/T858.png"
import SDPRO44 from "@/assets/SDPRO44.png"
import SDPRO44S from "@/assets/SDPRO44S.png"
import T170044 from "@/assets/T170044.png"
import T260036 from "@/assets/T260036.png" 
import XL3800 from "@/assets/XL3800.png"
import CV1200 from "@/assets/CV1200.png"         
import CV3230 from "@/assets/CV3230.png"
import SF5230EII from "@/assets/SF5230.png"
import SF9350EII from "@/assets/SF9350.png"                                    
import MF9350 from "@/assets/MF9350.png"
import SF9390 from "@/assets/SF9390.png"
import FT5230 from "@/assets/FT5230.png"
import GL9730 from "@/assets/GL9730.png"

export type Product = {
  id: string;
  name: string;
  brand: "Konica Minolta" | "HP" | "RISO" | "Godrej Interio";
  category: string;
  specs: string[];
  price: number;
  image: string;
};

export const BRANDS = ["Konica Minolta", "HP", "RISO", "Godrej Interio",] as const;

export const PRODUCTS: Product[] = [
  //// KONICA
  // Konica Minolta Office Colour MFP
  { id: "Entry-Colour", name: "Bizhub C226i / C266i", brand: "Konica Minolta", category: "Office Colour MFP", specs: ["A3 Colour Multifunction System", "Print, Copy & Scan Functions", "Designed for Office Workgroups"], price: "69000+GST", image: C226i },
  { id: "Mid-Colour", name: "Bizhub C227i / C287i", brand: "Konica Minolta", category: "Office Colour MFP", specs: ["A3 Colour Multifunction System", "10.1-inch Smart Operation Panel", "Cloud & Mobile Print Ready"], price: "48000+GST", image: C287i },
  { id: "Current-BizhubISeries", name: "Bizhub C250i / C300i / C360i", brand: "Konica Minolta", category: "Office Colour MFP", specs: ["High-Performance A3 Colour MFP", "Advanced Workflow Integration", "Mobile & Cloud Connectivity"], price: "265500+GST", image: C360i },
  { id: "NextGen-BizhubISeries", name: "Bizhub C251i / C301i / C361i", brand: "Konica Minolta", category: "Office Colour MFP", specs: ["High-Performance A3 Colour MFP", "Advanced Workflow Integration", "Professional Colour Output"], price: "218000+GST", image: C361i },
  { id: "HighVolume-Colour", name: "Bizhub C451i / C551i / C651i / C751i", brand: "Konica Minolta", category: "Office Colour MFP", specs: ["High-Speed Colour Document Processing", "Built for Medium to Large Workgroups", "Professional Colour Output"], price: "456000+GST", image: C751i },  
  // Konica Minolta Office Monochrome MFP    
  { id: "Entry-Series", name: "Bizhub 165en / 185en", brand: "Konica Minolta", category: "Office Monochrome MFP", specs: ["Compact A3 Monochrome MFP", "Essential Print, Copy & Scan", "Ideal for Small Offices"], price: "27000+GST", image: Bz165en },
  { id: "20-22PPM", name: "Bizhub 205i / 225i", brand: "Konica Minolta", category: "Office Monochrome MFP", specs: ["Reliable Monochrome Document System", "Low Operating Cost", "Designed for Daily Office Use"], price: 24950, image: Bz225i },
  { id: "20-24PPM", name: "Bizhub 207i / 227i / 247i", brand: "Konica Minolta", category: "Office Monochrome MFP", specs: ["A3 Monochrome Multifunction Device", "High Productivity Workflow", "Network Ready Operation"], price: "45000+GST", image: Bz227i },
  { id: "22-30PPM", name: "Bizhub 226i / 266i / 306i", brand: "Konica Minolta", category: "Office Monochrome MFP", specs: ["Efficient Monochrome Document Management", "Compact Office Footprint", "Dependable Daily Performance"], price: "69000+GST", image: Bz306i },
  { id: "Legacy-BizhubSeries", name: "Bizhub 227 / 287 / 367", brand: "Konica Minolta", category: "Office Monochrome MFP", specs: ["A3 Monochrome Multifunction Device", "High Productivity Workflow", "Network Ready Operation"], price: "94000+GST", image: Bz287 },
  { id: "Mid-Volume", name: "Bizhub 300i / 360i", brand: "Konica Minolta", category: "Office Monochrome MFP", specs: ["Advanced A3 Monochrome MFP", "High-Speed Office Productivity", "Seamless Workflow Integration"], price: 24950, image: Bz360i },
  { id: "High-Volume", name: "Bizhub 301i / 361i / 451i / 551i / 651i / 751i", brand: "Konica Minolta", category: "Office Monochrome MFP", specs: ["Enterprise-Class Monochrome MFP", "Scalable Office Productivity", "Built for Heavy Workloads"], price: 24950, image: Bz751i },
  { id: "Production", name: "Bizhub 750i / 950i", brand: "Konica Minolta", category: "Office Monochrome MFP", specs: ["Up to 95 ppm Output Speed", "High-Volume Document Processing", "Enterprise Duty Cycle"], price: 450000, image: Bz950i },
  // Konica Minolta Enterprise A4
  { id: "EnterpriseA4", name: "Bizhub C3300i / C3301i / C3320i / C3321i / C3350i / C3351i", brand: "Konica Minolta", category: "Enterprise A4 Colour", specs: ["A4 Colour Multifunction Platform", "Compact Enterprise Deployment", "Mobile & Cloud Ready"], price: 450000, image: C3351i },
  { id: "EnterpriseA4", name: "Bizhub C4000i / C4001i / C4050i / C4051i", brand: "Konica Minolta", category: "Enterprise A4 Colour", specs: ["Professional A4 Colour Printing", "High-Speed Business Output", "Enterprise Security Features"], price: 450000, image: C4051i },
  { id: "EnterpriseA4", name: "Bizhub 4200i / 4221i", brand: "Konica Minolta", category: "Enterprise A4 Monochrome", specs: ["A4 Monochrome Multifunction Device", "Reliable Office Productivity", "Optimised for Workgroups"], price: 450000, image: Bz4221i },
  { id: "EnterpriseA4", name: "Bizhub 4700i / 4701i / 4750i / 4751i", brand: "Konica Minolta", category: "Enterprise A4 Monochrome", specs: ["High-Speed A4 Monochrome Printing", "Enterprise Workflow Support", "Designed for Heavy Usage"], price: 450000, image: Bz4751i },
  { id: "EnterpriseA4", name: "Bizhub 5000i / 5021i", brand: "Konica Minolta", category: "Enterprise A4 Monochrome", specs: ["A4 Monochrome Printer", "Enterprise Print Performance", "Designed for High-Volume Workgroups"], price: 450000, image: Bz5021i },

  // Konica Mono Production
  { id: "MonoPP", name: "AccurioPrint 2100", brand: "Konica Minolta", category: "Monochrome Production", specs: ["100 ppm Production Output", "Professional Finishing Options", "High-Volume Print Environment"], price: 7000000, image: APT },
  { id: "MonoPP", name: "AccurioPress 7120 / 7136 / 7136P", brand: "Konica Minolta", category: "Monochrome Production", specs: ["Production Monochrome Printing", "Up to 136 ppm Output", "Commercial Print Applications"], price: 6000000, image: APS1 },
  { id: "MonoPP", name: "AccurioPress 6272P", brand: "Konica Minolta", category: "Monochrome Production", specs: ["High-Speed Duplex Production", "Accurate Registration Control", "Continuous Volume Printing"], price: 2000000, image: APS2 },

  // Konica Colour Production
  { id: "km-c3080", name: "AccurioPrint C4065 / AccurioPress C4070 / C4080", brand: "Konica Minolta", category: "Colour Production", specs: ["Professional Colour Production Press", "Advanced Inline Finishing", "Commercial Print Applications"], price: 3300000, image: C4080 },
  { id: "km-6120", name: "AccurioPress C74HC / C84HC", brand: "Konica Minolta", category: "Colour Production", specs: ["High Chroma Colour Technology", "Exceptional Colour Reproduction", "Premium Graphic Applications"], price: 2700000, image: C84HC },
  { id: "km-6136", name: "AccurioPress C7090 ENHANCED / C7100 ENHANCED", brand: "Konica Minolta", category: "Colour Production", specs: ["Production Colour Print Platform", "High Monthly Print Volumes", "Commercial Printing Environment"], price: 2000000, image: C7100E },
  { id: "km-6136p", name: "AccurioPress C12000 / C14000", brand: "Konica Minolta", category: "Colour Production", specs: ["Flagship Production Colour Press", "Up to 140 ppm Output", "Industrial Print Performance"], price: 2644000, image: C14000 },
  { id: "km-pro1100", name: "AccurioPress C12010 / C14010 / C12010S / C14010S", brand: "Konica Minolta", category: "Colour Production", specs: ["Advanced Production Colour Press", "Fifth Colour Station Capability", "High-End Commercial Printing"], price: 1185000, image: C14010S },

  //// HP
  // HP Entry-Level Technical Plotters
  { id: "eltp1", name: "HP DesignJet T650 (36-inch Printer)", brand: "HP", category: "Entry Level T-Series", specs: ["36-inch Wide Format Printing", "CAD & Technical Document Output", "Ethernet & Wireless Connectivity"], price: 875000, image: T650 },
  { id: "eltp2", name: "T650 / T230 (24-inch Printer)", brand: "HP", category: "Entry Level T-Series", specs: ["24-inch Wide Format Printing", "Architectural & Engineering Drawings", "Compact Desktop Footprint"], price: 300000, image: T65024 },

  // HP Professional CAD/GIS Printers & MFPs
  { id: "cadgis1", name: "HP DesignJet T908 / T850 36-inch MFP", brand: "HP", category: "Professional CAD / GIS MFP", specs: ["36-inch Technical Plotter", "High-Precision CAD Output", "Fast Multi-User Workflow"], price: 615000, image: T908 },
  { id: "cadgis2", name: "HP DesignJet T858 / T850 36-inch Printer", brand: "HP", category: "Professional CAD / GIS Printer", specs: ["36-inch Technical Printing", "AEC & GIS Applications", "Professional Colour Accuracy"], price: 265000, image: T858 },
  { id: "cadgis3", name: "HP DesignJet T830 24-inch MFP", brand: "HP", category: "Professional CAD / GIS Printers & MFP", specs: ["24-inch Technical Plotter", "Field & Site Office Printing", "Integrated Scan & Copy Functions"], price: 615000, image: T83024 },

  // HP Graphics & Photo Printers (Z Series)
  { id: "gpp1", name: "HP DesignJet Z6 24-inch Printer", brand: "HP", category: "Z-Series Graphics & Photo Printer", specs: ["Professional Photo Printing", "High-Resolution Colour Output", "Graphic Arts Applications"], price: 615000, image: Z624 },
  { id: "gpp2", name: "HP DesignJet Z6 44-inch Printer Single Roll PS", brand: "HP", category: "Z-Series Graphics & Photo Printer", specs: ["44-inch Graphic Production Printer", "PostScript Workflow Support", "Museum-Quality Print Output"], price: 615000, image: Z644S },
  { id: "gpp3", name: "HP DesignJet Z6 44-inch Printer Double Roll (V-Trimmer / V-Cutter)", brand: "HP", category: "Z-Series Graphics & Photo Printer", specs: ["Dual Roll Media Handling", "High-Volume Graphic Production", "Precision Colour Reproduction"], price: 615000, image: Z644D },

  // HP Large Format Scanners & MFP Solutions
  { id: "lfmfp1", name: "HP DesignJet SD Pro 44-inch MFP", brand: "HP", category: "Large Format MFP", specs: ["Large Format Scan & Copy", "44-inch Document Handling", "Technical Workflow Integration"], price: 615000, image: SDPRO44 },
  { id: "lfs2", name: "HP DesignJet SD Pro 2 (44-inch / 42-inch Scanner)", brand: "HP", category: "Large Format Scanner", specs: ["High-Speed Large Format Scanning", "42-inch & 44-inch Variants", "Accurate Technical Document Capture"], price: 615000, image: SDPRO44S },

  // HP Production CAD Printers
  { id: "cad1", name: "HP DesignJet T1700 44-inch Printer", brand: "HP", category: "Production CAD Printer", specs: ["Enterprise CAD Printing", "44-inch Technical Output", "Secure Workgroup Printing"], price: 615000, image: T170044 },
  { id: "cad2", name: "HP DesignJet T2600 36-inch Printer", brand: "HP", category: "Production CAD Printer", specs: ["Integrated Print, Scan & Copy", "36-inch Production Workflow", "Multi-User Collaboration"], price: 615000, image: T260036 },

  // HP High-Speed XL Production MFPs
  { id: "xlproduction1", name: "HP DesignJet XL 3600 / XL 3800 (36-inch MFP)", brand: "HP", category: "High-Speed XL Production MFP", specs: ["High-Speed Production Printing", "Instant First Page Output", "Continuous Large Format Workflow"], price: 615000, image: XL3800 },

  //// HP
  // RISO DIGITAL DUPLICATORS
  { id: "riso-mf93501", name: "Riso CV1200", brand: "RISO", category: "Entry-Level Duplicator", specs: ["120 Pages Per Minute Output", "Low Cost Per Printed Page",   "Ideal for Schools & Institutions"], price: 1050000, image: CV1200 },
  { id: "riso-sf93502", name: "Riso CV3030 / CV 3130 / CV3230", brand: "RISO", category: "Office Document Production", specs: ["Up to 130 Pages Per Minute", "High-Volume Document Production", "Economical Ink-Based Printing"], price: 785000, image: CV3230 },
  { id: "riso-sf50303", name: "Riso SF5030EII / SF5130EII / SF5230EII", brand: "RISO", category: "HIGH-SPEED PRODUCTION", specs: ["High-Speed Monochrome Production", "Reliable Bulk Document Printing", "Designed for Continuous Operation"], price: 415000, image: SF5230EII },
  { id: "riso-sf53504", name: "Riso SF5330EII / SF5350EII / SF9350EII", brand: "RISO", category: "HEAVY-DUTY DOCUMENT PRODUCTION", specs: ["Production-Class Print Performance", "Up to 190 Pages Per Minute", "Built for Large Print Volumes"], price: 650000, image: SF9350EII },
  { id: "riso-cv30305", name: "Riso MF9350", brand: "RISO", category: "Dual Colour Duplicator", specs: ["Single-Pass Full Colour Printing", "High-Speed Production Output", "Low Running Cost per Page"], price: 200000, image: MF9350 },
  { id: "riso-cv30305", name: "Riso SF9390", brand: "RISO", category: "ULTRA-HIGH VOLUME PRODUCTION", specs: ["190 Pages Per Minute Output", "Ultra-High Volume Printing", "Maximum Productivity Workflow"], price: 200000, image: SF9390 },

  // RISO COMCOLOR
  { id: "riso-cv30305", name: "Riso FT1430 / FT2430 / FT3430 / FT5230", brand: "RISO", category: "COMCOLOR PRODUCTION SERIES", specs: ["Full Colour Inkjet Production", "Consistent High-Speed Performance", "Suitable for Commercial Print Environments"], price: 200000, image: FT5230 },
  { id: "riso-cv30305", name: "Riso GL7430 / GL9730", brand: "RISO", category: "COMCOLOR ADVANCED SERIES", specs: ["Advanced Full Colour Production", "High-Speed Inkjet Technology", "Professional Commercial Print Quality"], price: 200000, image: GL9730 },





];
