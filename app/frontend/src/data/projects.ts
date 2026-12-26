export type Project = {
  image: string;
  slug: string;
  title: string;
  category: string;
  period: string;
  text: string;
  tools: string;
  demo: string;
  github: string;
  role?: string;
  problem?: string;
  challenge?: string;
  outcome?: string;
  highlights?: string[];
  gallery?: { src: string; alt: string }[];
};

export const projects: Project[] = [
  {
    image: "/projects/cubbie-nft-marketplace.webp",
    slug: "cubbie-nft-marketplace",
    role: "Built solo: product concept, visual direction, UI/UX design, character and asset selection, brand identity and frontend implementation.",
    problem: "I wanted an NFT marketplace experience with its own identity: a collectible ecosystem, not just a page that lists and sells NFTs.",
    challenge: "Avoiding a template look while balancing visuals, performance and usability. I set a consistent design direction, structured the frontend into components, and optimized the visual assets.",
    outcome: "A working frontend prototype with sample data and assets: no smart contract or on-chain transactions yet. Next: wallet integration, smart contracts and on-chain NFT trading.",
    title: "CUBBIE NFT Marketplace",
    category: "Marketplace",
    period: "NFT Marketplace · Frontend Prototype",
    text: "A bold exploration of digital ownership and collectible culture. CUBBIE NFT Marketplace pairs distinctive visual identity with a refined marketplace experience, bringing digital collectibles into a clean, modern Web3 environment.",
    tools: "React, TypeScript, Tailwind CSS",
    demo: "https://www.cubbienft.my.id/",
    github: "https://github.com/ahmad-choirudin/cubbie-nft-market",
    highlights: [
      "Digital collectibles marketplace concept focused on ownership and collectible culture.",
      "Distinctive visual identity designed for a modern Web3 environment.",
      "Clean marketplace experience with a refined interface.",
      "Frontend technology stack built with React, TypeScript, and Tailwind CSS.",
    ],
  },
  {
    image: "/projects/web3-research-os.webp",
    slug: "web3-research-os",
    role: "I designed and built the dashboard, including the CoinGecko and DefiLlama integrations, crypto news, and a read-only wallet checker.",
    problem: "Crypto research meant juggling many tabs: CoinGecko for prices, DefiLlama for DeFi data, news sites for market updates, and block explorers for wallets. I wanted it all in one dashboard so research would be more practical and organized.",
    challenge: "The hardest part was combining APIs with different structures and behavior while keeping the dashboard light and easy to use. I studied each API's documentation, organized data fetching, and built the features step by step. The wallet checker is read-only, so users never connect a wallet or grant transaction access.",
    outcome: "The dashboard tracks crypto prices, shows DeFi TVL and ecosystem data, follows crypto news, and checks wallets read-only. I built it for my own research and now use it as one of my research tools and as a portfolio piece for Web3 and API integration work.",
    title: "CUBBIE Web3 Research OS",
    category: "Dashboard",
    period: "Web3 Analytics · Research Dashboard",
    text: "A unified command center for exploring the crypto ecosystem. Track live market data, analyze price movements, discover DeFi protocol insights, follow crypto news, monitor wallet balances, and manage research workflows all in one purpose-built Web3 workspace.",
    tools: "React, Vite, TypeScript, Tailwind CSS, CoinGecko, DefiLlama",
    demo: "https://www.web3os.my.id/",
    github: "https://github.com/ahmad-choirudin/Web3-Research-OS",
    highlights: [
      "Live cryptocurrency market data and price movement monitoring.",
      "DeFi protocol insights to support ecosystem research.",
      "Crypto news discovery in one centralized workspace.",
      "Wallet balance monitoring.",
      "Unified research workflow for exploring the Web3 ecosystem.",
      "Integration with CoinGecko and DefiLlama.",
    ],
  },
  {
    image: "/projects/airdrop-tracker.webp",
    slug: "airdrop-tracker",
    role: "Built solo: concept, app structure, UI/UX design and frontend implementation, with technical documentation and references along the way.",
    problem: "Every airdrop has its own tasks, deadlines, requirements and progress. Tracking them across Telegram, project sites and spreadsheets made it easy to miss a task or deadline.",
    challenge: "Keeping tracking simple and the dashboard uncluttered as projects and tasks grow. I split the app into components, structured the data, and saved progress in the browser with LocalStorage. Data is entered and updated manually.",
    outcome: "A dashboard I can use to manage my airdrop activity in a more organized way. Built for my own needs, it is also a portfolio piece for frontend work and understanding Web3 users.",
    title: "CUBBIE Airdrop Tracker",
    category: "Dashboard",
    period: "Web3 Tracker · Dashboard",
    text: "A clean and simple Web3 dashboard that helps users track, manage, and stay updated on airdrop opportunities across multiple projects, all in one place.",
    tools: "React, Vite, Tailwind CSS, Lucide React",
    demo: "https://www.dropwatch.web.id/",
    github: "https://github.com/ahmad-choirudin/airdrop-tracker",
    highlights: [
      "Centralized tracking of airdrop opportunities across multiple projects.",
      "A dashboard interface designed to organize airdrop information.",
      "A simple workflow for managing and following opportunities.",
      "Built with React, Vite, Tailwind CSS, and Lucide React, with progress saved in LocalStorage.",
    ],
  },
];
