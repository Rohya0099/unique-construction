export type ProjectStatus = "COMPLETED" | "UNDER_CONSTRUCTION" | "PLANNING";

export interface Project {
  id: string;
  title: string;
  description: string;
  category: "Residential" | "Commercial" | "Infrastructure";
  images: string[];
  location: string;
  budget: string; // Formatting in INR e.g., "₹85 Lakhs", "₹2.1 Cr"
  completionDate: string;
  status: ProjectStatus;
  featured: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: "Compass" | "Building" | "HardHat" | "Calculator" | "MapPin" | "Award" | "CheckCircle";
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  caption: string;
  category: "Site Progress" | "Designs & Blueprints" | "Finished Landmarks";
}

export type EnquiryStatus = "NEW" | "CONTACTED" | "IN_PROGRESS" | "CLOSED";

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
}

export interface BlueprintFile {
  name: string;
  path: string;
  language: string;
  code: string;
  description: string;
}
