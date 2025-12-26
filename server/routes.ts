import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.get(api.content.getAll.path, async (req, res) => {
    const [projects, solutions, stats, clients, industries] = await Promise.all([
      storage.getProjects(),
      storage.getSolutions(),
      storage.getStats(),
      storage.getClients(),
      storage.getIndustries(),
    ]);

    res.json({
      projects,
      solutions,
      stats,
      clients,
      industries,
    });
  });

  // Seed Data
  seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingStats = await storage.getStats();
  if (existingStats.length > 0) return;

  // Stats
  await storage.createStat({ label: "Projects", value: "250+" });
  await storage.createStat({ label: "Lives Impacted", value: "400k+" });
  await storage.createStat({ label: "Client Relationship", value: "10+ Years" });
  await storage.createStat({ label: "Satisfaction", value: "100%" });

  // Solutions
  await storage.createSolution({
    number: "01",
    title: "Enterprise Software Development",
    description: "Build scalable, secure, and efficient enterprise solutions tailored to your business needs."
  });
  await storage.createSolution({
    number: "02",
    title: "AI Solutions",
    description: "Leverage cutting-edge AI to automate processes, gain insights, and drive smarter decisions tailored to your business."
  });
  await storage.createSolution({
    number: "03",
    title: "Software Product Development",
    description: "Transform your idea into a market-ready software product with end-to-end development."
  });
  await storage.createSolution({
    number: "04",
    title: "Blockchain Solutions",
    description: "Build secure, transparent, and decentralized applications using blockchain technology tailored to your business needs."
  });
  await storage.createSolution({
    number: "05",
    title: "Software Project Management",
    description: "Ensure smooth delivery with expert planning, execution, and monitoring of your software projects."
  });
  await storage.createSolution({
    number: "06",
    title: "UI/UX Design Services",
    description: "Craft intuitive and engaging user experiences through strategic design and prototyping."
  });

  // Projects
  await storage.createProject({
    title: "Gigaboost.ai",
    description: "Gigaboost is a standalone web application designed to simplify and automate the process of creating and managing investor outreach email campaigns.",
    imageUrl: "https://www.exec9.com/_next/image?url=%2Fgigaboost.png&w=3840&q=75",
    tags: ["Web App", "Automation", "Email"],
    link: "#"
  });
  await storage.createProject({
    title: "Thinkfirst.se",
    description: "ThinkFirst is a modern EdTech web application designed to transform grammar learning in schools through AI-powered content.",
    imageUrl: "https://www.exec9.com/_next/image?url=%2Fthinkfirst.png&w=3840&q=75",
    tags: ["EdTech", "AI", "Education"],
    link: "#"
  });
  await storage.createProject({
    title: "Provision Planner",
    description: "Provision Planner is a cross-platform desktop application built using Electron, React, and Express, designed to help users efficiently manage their household provisions.",
    imageUrl: "https://www.exec9.com/_next/image?url=%2Fprovision-planner.png&w=3840&q=75",
    tags: ["Desktop App", "Electron", "React"],
    link: "#"
  });
  await storage.createProject({
    title: "Kypi.io",
    description: "KYPI is a campaign performance tracking dashboard built for a client who previously relied on manual workflows to manage and analyze marketing data.",
    imageUrl: "https://www.exec9.com/_next/image?url=%2Fkypi.png&w=3840&q=75",
    tags: ["Dashboard", "Analytics", "Marketing"],
    link: "#"
  });
  await storage.createProject({
    title: "Rizzdate.app",
    description: "RizzDate is a next-generation dating application designed for Android and iOS, focusing on authentic, voice-first interactions.",
    imageUrl: "https://www.exec9.com/_next/image?url=%2Frizzdate.png&w=3840&q=75",
    tags: ["Mobile App", "iOS", "Android"],
    link: "#"
  });
  await storage.createProject({
    title: "Senzi",
    description: "Senzi is a full-featured dropshipping platform designed specifically for the Libyan market.",
    imageUrl: "https://www.exec9.com/_next/image?url=%2Fsenzi.png&w=3840&q=75",
    tags: ["E-Commerce", "Platform", "Dropshipping"],
    link: "#"
  });
  await storage.createProject({
    title: "UniLabs",
    description: "UniLabs is the first AI-powered decentralized finance (DeFi) asset management platform.",
    imageUrl: "https://www.exec9.com/_next/image?url=%2Funilabs.png&w=3840&q=75",
    tags: ["DeFi", "AI", "Crypto"],
    link: "#"
  });

  // Clients
  await storage.createClient({ name: "Microsoft", logoUrl: "https://www.exec9.com/svg/microsoft.svg" });
  await storage.createClient({ name: "Deloitte", logoUrl: "https://www.exec9.com/svg/deloitte.svg" });
  await storage.createClient({ name: "Etisalat", logoUrl: "https://www.exec9.com/svg/etisalat.svg" });
  await storage.createClient({ name: "Gigaboost", logoUrl: "https://www.exec9.com/svg/gigaboost.svg" });
  await storage.createClient({ name: "ThinkFirst", logoUrl: "https://www.exec9.com/svg/thinkfirst.svg" });

  // Industries
  await storage.createIndustry({ name: "Retail", icon: "ShoppingBag" });
  await storage.createIndustry({ name: "E-Commerce", icon: "ShoppingCart" });
  await storage.createIndustry({ name: "Fintech", icon: "Shield" });
  await storage.createIndustry({ name: "Healthcare", icon: "HeartPulse" });
  await storage.createIndustry({ name: "Education", icon: "GraduationCap" });
}
