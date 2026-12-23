import type { BlueprintKind } from "@/components/ui/Blueprint";
import type { Machine, Service, TeamMember } from "@/utils/types";

/**
 * Built-in content shown until the matching Firestore collection has entries
 * (Admin → Services / Machinery). Review it against the actual shop floor.
 */
type BuiltInService = Service & { id: string; art: BlueprintKind };
type BuiltInMachine = Machine & { id: string; art: BlueprintKind };

const service = (
  id: string, art: BlueprintKind, title: string,
  description: string, processDetails: string, benefits: string[]
): BuiltInService => ({ id, art, title, description, processDetails, benefits, status: "active" });

export const DEFAULT_SERVICE_CONTENT: BuiltInService[] = [
  service("metal-fabrication", "fabrication", "SS & MS Metal Fabrication",
    "Stainless steel and mild steel fabrication of components, assemblies and structures to your drawings or samples.",
    "Drawing review → material selection → cutting → forming → welding → finishing → inspection.",
    ["SS and MS work", "One-off and batch production", "Built to drawing or sample"]),
  service("cnc-cutting", "laser", "Precision Laser Cutting",
    "Programmed cutting of sheet and plate profiles for accurate, repeatable parts with clean edges.",
    "DXF/DWG preparation → nesting for material yield → laser cutting → deburring → dimensional check.",
    ["Complex profiles", "Repeatable batches", "Reduced material waste"]),
  service("cnc-bending", "bending", "CNC Bending",
    "Press brake bending of sheet and plate for brackets, enclosures, channels and furniture parts.",
    "Flat pattern development → tool selection → programmed bend sequence → angle and size verification.",
    ["Consistent angles", "Multi-bend parts", "Less welding and fewer joints"]),
  service("sheet-metal", "fabrication", "Sheet Metal Work",
    "Enclosures, panels, cabinets, trays, guards, ducting and other formed sheet metal assemblies.",
    "Development → cutting → punching and notching → bending → joining → surface finishing.",
    ["Prototype to batch", "SS and MS sheet", "Assembly-ready parts"]),
  service("plate-rolling", "rolling", "Plate Rolling",
    "Rolling of plate and sheet into cylinders, curved sections and cones for tanks, hoppers and ducting.",
    "Blank development → edge preparation → progressive rolling → radius check → seam welding.",
    ["Cylindrical and curved parts", "Uniform radius", "Rolled and welded assemblies"]),
  service("welding", "welding", "Laser Welding & Fabrication Welding",
    "Laser welding and fabrication welding of stainless and mild steel, for smooth weld joints and a clean finish.",
    "Joint preparation → fixturing and tacking → welding → distortion control → grinding → visual inspection.",
    ["SS and MS joints", "Jig-based repeatability", "Clean finishing"]),
  service("pipe-bending", "pipe", "Pipe Bending",
    "Bending of pipe and tube for chairs, furniture frames, railings, grills and custom structures.",
    "Design review → tube selection → bend setup → bending → fit-up check → welding and finishing.",
    ["Smooth, consistent bends", "Furniture and railing frames", "Custom shapes"]),
  service("gates-grills-railings", "gate", "Gates, Grills & Railings",
    "Decorative grills, gates and railings made to your design concept or developed with our help.",
    "Measurements and concept → design approval → cutting and bending → welding → finishing.",
    ["Decorative designs", "Made to size", "Powder-coated finish"]),
  service("powder-coating", "coating", "Powder Coating",
    "Durable, uniform powder-coated finishes for fabricated parts, furniture and structures.",
    "Surface cleaning and pre-treatment → electrostatic powder application → oven curing → finish check.",
    ["Corrosion protection", "Wide choice of shades", "Even, hard-wearing finish"]),
  service("design-development", "design", "Design & Product Development",
    "Turning sketches, samples and requirements into manufacturable drawings and prototypes.",
    "Requirement study → CAD modelling → design for manufacture → prototype → approval.",
    ["Fewer production surprises", "Sample development", "Cost-aware design"]),
  service("furniture-manufacturing", "furniture", "SS & MS Furniture Manufacturing",
    "Chairs, dining tables, office tables and custom metal furniture for institutional and commercial use.",
    "Design confirmation → tube and sheet processing → welding → polishing or coating → assembly.",
    ["SS and MS chairs", "Dining and office tables", "Custom sizes and finishes"]),
  service("custom-fabrication", "machining", "Custom Industrial Fabrication & Structures",
    "Purpose-built equipment, frames, platforms, racks and metal structures for industrial requirements.",
    "Site or drawing study → engineering → fabrication → trial fit → finishing → dispatch.",
    ["Made to requirement", "Frames, racks and platforms", "Single point of responsibility"]),
];

const machine = (
  id: string, art: BlueprintKind, title: string, description: string,
  workingSize: string, materials: string
): BuiltInMachine => ({ id, art, title, description, workingSize, materials, status: "active" });

export const DEFAULT_MACHINERY: BuiltInMachine[] = [
  machine("cutting", "laser", "Laser Cutting Machine", "Profile cutting of sheet and plate from CAD files.", "Sheet size × thickness", "MS, SS sheet and plate"),
  machine("press-brake", "bending", "CNC Press Brake", "Programmed bending for accurate, repeatable angles.", "Bend length × thickness", "MS, SS sheet and plate"),
  machine("plate-rolling", "rolling", "Plate Rolling Machine", "Forming cylinders, cones and curved sections.", "Roll width × thickness, min. diameter", "MS, SS plate"),
  machine("welding", "welding", "Laser Welding", "Smooth, precise weld joints on fabricated parts.", "Thickness range", "MS, SS"),
  machine("pipe-bending", "pipe", "Pipe Bending Machine", "Bending of pipe and tube for frames and railings.", "Pipe diameter × wall thickness", "MS, SS pipe and tube"),
  machine("coating", "coating", "Powder Coating Line", "Pre-treatment, spray application and oven curing.", "Max. part L × W × H", "Coated metal parts"),
  machine("workshop", "machining", "Workshop Machines", "Cutting, drilling, grinding and polishing support operations.", "As per job", "MS, SS"),
];

export const TEAM: TeamMember[] = [
  { title: "Priyank Mevada", phone: "+91 96386 55738", status: "active" },
  { title: "Suthar Maulik", phone: "+91 85116 23074", status: "active" },
];

export const COMPANY_ABOUT = [
  "Established in 2026, we are a custom metal fabrication and manufacturing company specialising in innovative, high-quality metal products and customised fabrication solutions.",
  "We focus on designing and manufacturing a wide range of products, including metal chairs, decorative grills, gates, railings, furniture, and other customised metal structures based on customer requirements and design concepts.",
  "Our manufacturing capabilities include precision laser cutting, laser welding, powder coating, pipe bending, and customised metal fabrication. By combining modern manufacturing techniques with skilled workmanship, we aim to deliver products with excellent finishing, smooth weld joints, precision, durability, and consistent quality.",
  "Whether a customer provides a ready-made design or needs assistance in developing a new concept, we work closely with them to transform their ideas into practical, high-quality manufactured products.",
  "Our commitment is to provide reliable fabrication services, customised manufacturing solutions, professional finishing, and customer-focused service.",
];

export const CAPABILITIES = ["Laser Cutting", "Laser Welding", "Pipe Bending", "Powder Coating", "Custom Fabrication"];

export const INDUSTRIES = [
  { title: "Industrial Plants", text: "Guards, platforms, frames, ducting and hoppers." },
  { title: "Hospitality & Institutions", text: "Chairs, dining tables and food-service furniture." },
  { title: "Offices & Commercial", text: "Office tables, fixtures and custom metal furniture." },
  { title: "Construction & Infrastructure", text: "Metal structures, supports and fabricated assemblies." },
];
