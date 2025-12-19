import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

type Product = {
  title: string;
  subtitle: string;
  description: string;
  cta: string;
  image: string;
  badge?: string;
  highlights: string[];
};

const products: Product[] = [
  {
    title: "Residential",
    subtitle: "Fixed locations",
    description:
      "High-speed connectivity engineered to withstand extreme climates and deliver consistent performance in remote regions.",
    cta: "Order Now",
    image: "/residential.jpg",
    badge: "Most Popular",
    highlights: ["Up to 220 Mbps down", "< 30 ms latency", "Self-orienting hardware"],
  },
  {
    title: "Roam Fleet",
    subtitle: "Land mobility",
    description:
      "Stay connected on expeditions and critical missions with hardware optimized for vehicles on the move.",
    cta: "Explore Plans",
    image: "/mobility.jpg",
    highlights: ["In-motion performance", "Global coverage", "12V/24V ready"],
  },
  {
    title: "Maritime",
    subtitle: "Open ocean",
    description:
      "Purpose-built terminals withstand salt, spray, and heavy seas while maintaining resilient, low-latency coverage offshore.",
    cta: "Talk to Sales",
    image: "/maritime.jpg",
    highlights: ["Triple-redundant links", "Managed bandwidth", "24/7 monitoring"],
  },
];

const metrics = [
  { label: "Satellites in orbit", value: "5,300+" },
  { label: "Average latency", value: "< 30 ms" },
  { label: "Countries online", value: "70+" },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroMedia} />
        <div className={styles.heroGradient} />
        <header className={`container ${styles.navbar}`}>
          <span className={styles.brand}>ASTROLINK</span>
          <nav className={styles.navLinks}>
            <Link href="#service">Service</Link>
            <Link href="#technology">Technology</Link>
            <Link href="#coverage">Coverage</Link>
            <Link href="#fleet">Fleet</Link>
            <Link href="#support">Support</Link>
          </nav>
          <Link href="#availability" className={styles.primaryButton}>
            Check Availability
          </Link>
        </header>
        <div className={`container ${styles.heroContent}`}>
          <p className={styles.heroEyebrow}>Next-generation satellite internet</p>
          <h1>Low-latency connectivity engineered for Earth&apos;s most remote missions.</h1>
          <p className={styles.heroSubtitle}>
            Astrolink leverages a mesh of laser-linked satellites delivering fiber-like performance to land, sea, and air operations.
          </p>
          <div className={styles.heroActions}>
            <Link href="#availability" className={styles.primaryButton}>
              Get Started
            </Link>
            <Link href="#technology" className={styles.secondaryButton}>
              How It Works
            </Link>
          </div>
          <div className={styles.metrics}>
            {metrics.map((metric) => (
              <div key={metric.label} className={styles.metric}>
                <span>{metric.value}</span>
                <p>{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.scrollHint}>Scroll to discover</div>
      </section>

      <section id="availability" className={styles.availability}>
        <div className={`container ${styles.availabilityCard}`}>
          <div>
            <h2>Engineered for everywhere you need to operate.</h2>
            <p>
              From polar expeditions to frontline emergency response, Astrolink deploys rapidly and stays online when terrestrial networks fail.
            </p>
          </div>
          <form className={styles.availabilityForm}>
            <label htmlFor="address">Service address</label>
            <input
              id="address"
              name="address"
              placeholder="Enter service location"
              autoComplete="street-address"
            />
            <button type="submit">Check Availability</button>
            <span>Instant availability lookup in 70+ countries.</span>
          </form>
        </div>
      </section>

      <section id="service" className={styles.products}>
        <div className={`container ${styles.sectionHeader}`}>
          <p className={styles.sectionEyebrow}>Plans</p>
          <h2>Hardware designed for every mission profile.</h2>
          <p>
            Select a system optimized for stationary command posts, mobile response fleets, or maritime operations without compromising throughput.
          </p>
        </div>
        <div className={`container ${styles.productGrid}`}>
          {products.map((product) => (
            <article key={product.title} className={styles.productCard}>
              <div className={styles.productMedia}>
                <Image
                  src={product.image}
                  alt={`${product.title} terminal`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  priority={product.title === "Residential"}
                />
                {product.badge && <span className={styles.productBadge}>{product.badge}</span>}
              </div>
              <div className={styles.productBody}>
                <p className={styles.productSubtitle}>{product.subtitle}</p>
                <h3>{product.title}</h3>
                <p className={styles.productDescription}>{product.description}</p>
                <ul>
                  {product.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link href="#contact" className={styles.cardButton}>
                  {product.cta}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="coverage" className={styles.coverage}>
        <div className={`container ${styles.coverageGrid}`}>
          <div>
            <p className={styles.sectionEyebrow}>Coverage</p>
            <h2>Global laser-linked constellation.</h2>
            <p>
              Astrolink satellites form an adaptive mesh network, dynamically routing traffic through optical links to maintain fiber-class performance even during congestion.
            </p>
            <div className={styles.coverageStats}>
              <div>
                <span>10x</span>
                <p>Lower latency versus GEO systems</p>
              </div>
              <div>
                <span>99.8%</span>
                <p>Network uptime across the constellation</p>
              </div>
            </div>
          </div>
          <div className={styles.coveragePanel}>
            <div className={styles.mapGlow} />
            <div className={styles.mapCopy}>
              <h3>Live Coverage Map</h3>
              <p>
                Track satellites, scheduled launches, and availability by region in real time through the Astrolink Mission Control dashboard.
              </p>
              <Link href="#" className={styles.secondaryButton}>
                Launch Dashboard
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="technology" className={styles.technology}>
        <div className={`container ${styles.techGrid}`}>
          <div>
            <p className={styles.sectionEyebrow}>Technology</p>
            <h2>Built atop adaptive phased array antennas.</h2>
            <p>
              Electronically steered arrays lock onto satellites within milliseconds, enabling seamless handoffs between orbital planes without service interruption.
            </p>
            <div className={styles.techDetails}>
              <div>
                <h4>Install in minutes</h4>
                <p>Self-orienting mounts and single-cable power simplify deployments in remote sites.</p>
              </div>
              <div>
                <h4>Enterprise-grade security</h4>
                <p>End-to-end encryption, zero-touch provisioning, and fleet-wide configuration management.</p>
              </div>
              <div>
                <h4>Edge intelligence</h4>
                <p>Onboard compute manages bandwidth policy, QoS profiles, and automatic failover.</p>
              </div>
            </div>
          </div>
          <div className={styles.techPanel}>
            <div className={styles.techOverlay}>
              <span>Mission Ready</span>
              <p>Designed to meet demanding regulatory standards for defense, emergency services, and critical infrastructure.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="fleet" className={styles.launches}>
        <div className={`container ${styles.launchesContent}`}>
          <p className={styles.sectionEyebrow}>Launch cadence</p>
          <h2>Monthly deployments keep capacity ahead of demand.</h2>
          <div className={styles.launchStats}>
            <div>
              <span>58</span>
              <p>Launches scheduled this year</p>
            </div>
            <div>
              <span>120</span>
              <p>New satellites activated every month</p>
            </div>
            <div>
              <span>4</span>
              <p>Ground station upgrades each quarter</p>
            </div>
          </div>
        </div>
      </section>

      <section id="support" className={styles.ctaSection}>
        <div className={`container ${styles.ctaCard}`}>
          <div>
            <h2>Partner with Astrolink mission control.</h2>
            <p>
              Work with our specialists to architect redundant communications designed for resilience when it matters most.
            </p>
          </div>
          <div className={styles.ctaButtons}>
            <Link href="#contact" className={styles.primaryButton}>
              Contact Sales
            </Link>
            <Link href="#" className={styles.secondaryButton}>
              Download Spec Sheet
            </Link>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={`container ${styles.footerContent}`}>
          <span className={styles.brand}>ASTROLINK</span>
          <div className={styles.footerLinks}>
            <Link href="#">Privacy</Link>
            <Link href="#">Terms</Link>
            <Link href="#">Status</Link>
            <Link href="#">Careers</Link>
          </div>
          <p>© {new Date().getFullYear()} Astrolink Communications. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
