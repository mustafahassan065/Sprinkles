'use client';
import { useState } from 'react';
import Link from 'next/link';

const posts = [
  { slug:'vegetable-seed-spacing-guide-texas', title:'Vegetable Spacing Chart: How Far Apart to Plant in Texas', excerpt:'Use this vegetable spacing chart for Texas gardens. Learn how far apart to plant lettuce, tomatoes, squash and more, plus raised bed and drip irrigation tips.', date:'December 2026', readTime:'7 min read', category:'Vegetable Gardening', image:'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800&q=80&fit=crop' },
  { slug:'seed-germination-soil-temperature-texas', title:'Seed Germination Temperature Chart for Texas Gardens', excerpt:'Check soil temperature before you plant. Our germination chart shows minimum and ideal soil temps for common vegetables, plus Dallas timing tips.', date:'December 2026', readTime:'8 min read', category:'Vegetable Gardening', image:'https://images.unsplash.com/photo-1622383563227-04401ab4e5ea?w=800&q=80&fit=crop' },
  { slug:'texas-bloom-based-vegetable-planting-guide', title:"Texas Planting Guide: Plant Vegetables by What's Blooming", excerpt:"Skip the calendar. Use daffodils, redbuds, roses and other blooms as nature's planting signals for your Texas vegetable garden, with matching soil temps.", date:'December 2026', readTime:'7 min read', category:'Vegetable Gardening', image:'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&q=80&fit=crop' },
  { slug:'natural-fertilizers-coffee-grounds-eggshells-garden', title:'Coffee Grounds, Eggshells & Wood Ash: What Works in Texas', excerpt:'Do coffee grounds acidify soil? Do eggshells stop blossom end rot? Learn what natural fertilizers really do in Texas gardens and how to use them safely.', date:'December 2026', readTime:'7 min read', category:'Plant Health', image:'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=800&q=80&fit=crop' },
  { slug:'planting-success-system-texas-gardens', title:'Texas Garden Planting System: Temperature, Timing, Spacing', excerpt:'Combine soil temperature, germination timing and plant spacing into one simple system for a stronger, more predictable Texas vegetable garden.', date:'December 2026', readTime:'8 min read', category:'Vegetable Gardening', image:'https://images.unsplash.com/photo-1471193945509-9ad0617afabf?w=800&q=80&fit=crop' },
  { slug:'how-much-water-do-sprinklers-use', title:'How Much Water Do Your Sprinklers Use? 6 Ways to Find Out', excerpt:'Not sure how much water your sprinklers use? Learn 6 simple ways to measure gallons and inches per week so you can cut waste and lower your water bill.', date:'May 2025', readTime:'8 min read', category:'Water Conservation', image:'https://images.unsplash.com/photo-1743742566156-f1745850281a?w=800&q=80&fit=crop' },
  { slug:'repair-or-replace-sprinkler-system', title:'Repair or Replace Your Sprinkler System? A Smart Way to Decide', excerpt:'Is it time for a quick fix or a full upgrade? Learn the warning signs, typical repair costs in Dallas/Ft. Worth, and when replacing your sprinkler system saves money.', date:'April 2025', readTime:'6 min read', category:'System Maintenance', image:'https://images.unsplash.com/photo-1692369584496-3216a88f94c1?w=800&q=80&fit=crop' },
  { slug:'seasonal-sprinkler-system-maintenance', title:'Seasonal Sprinkler Maintenance: Greener Lawn, Lower Water Bill', excerpt:'Routine sprinkler maintenance prevents dry spots, leaks, and wasted water. Follow this seasonal checklist to keep your lawn green and your utility bill low.', date:'March 2025', readTime:'6 min read', category:'System Maintenance', image:'https://images.unsplash.com/photo-1780772415259-bda4359205a8?w=800&q=80&fit=crop' },
  { slug:'how-often-to-water-lawn-texas-by-season', title:'How Often to Water Your Lawn in Texas, Season by Season', excerpt:'How often should you water your Texas lawn? Get a simple season by season guide for cool season and warm season grasses, plus the best time of day to water.', date:'February 2025', readTime:'6 min read', category:'Lawn Care', image:'https://images.unsplash.com/photo-1614014246262-3cc8b5db87bf?w=800&q=80&fit=crop' },
  { slug:'sprinkler-zones-explained-how-they-work', title:'Sprinkler Zones Explained: Why Some Lawn Areas Stay Dry', excerpt:'Why is part of your lawn lush while another part stays dry or soggy? Learn how sprinkler zones work and how to manage them for a greener, healthier Texas yard.', date:'January 2025', readTime:'6 min read', category:'Irrigation Tips', image:'https://images.unsplash.com/photo-1761867660739-cdafe1141021?w=800&q=80&fit=crop' },
  { slug:'watering-by-temperature-texas-lawns', title:'Watering by Temperature: A Simple Rule for Texas Lawns', excerpt:'How much water does your lawn really need? Use this simple temperature based rule, learn the 4 sprinkler types, and protect your valves through winter.', date:'December 2024', readTime:'6 min read', category:'Water Conservation', image:'https://images.unsplash.com/photo-1777120765956-97edeef2bc23?w=800&q=80&fit=crop' },
  { slug:'backflow-prevention-code-compliance', title:'Backflow Prevention and Code Compliance Services', excerpt:'Backflow prevention protects your drinking water and keeps your irrigation system compliant with local codes. Many homeowners overlook this part of the system.', date:'November 2024', readTime:'5 min read', category:'Code Compliance', image:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80&fit=crop' },
  { slug:'lawn-care-equipment-texas', title:'Choosing the Right Lawn Care Equipment for Texas Yards', excerpt:'Lawn care in Texas is not simple. Heat, clay soil, and fast growing grass make it harder to maintain a healthy lawn. Using the wrong equipment makes the job even more difficult.', date:'October 2024', readTime:'5 min read', category:'Lawn Care', image:'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80&fit=crop' },
  { slug:'identifying-fixing-common-irrigation-issues', title:'Identifying and Fixing Common Irrigation Issues', excerpt:'Irrigation systems do not fail overnight. Small issues develop over time. Soil movement, weather changes, and system age all affect performance.', date:'September 2024', readTime:'6 min read', category:'Irrigation Tips', image:'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80&fit=crop' },
  { slug:'lawn-aeration-north-texas', title:'Lawn Aeration Services in North Texas', excerpt:'Soil compaction is one of the most common problems in Texas lawns. When soil becomes dense, grass roots struggle to grow. Water does not absorb properly.', date:'August 2024', readTime:'5 min read', category:'Lawn Care', image:'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80&fit=crop' },
  { slug:'lawn-fertilization-grass-type-texas', title:'Lawn Fertilization by Grass Type in Texas', excerpt:'Fertilizer is not one size fits all. Each grass type in Texas requires a different nutrient plan. Using the wrong fertilizer leads to weak growth, poor color, and wasted money.', date:'July 2024', readTime:'6 min read', category:'Lawn Care', image:'https://images.unsplash.com/photo-1563906267088-b029e7101114?w=800&q=80&fit=crop' },
  { slug:'lowering-ph-inert-potting-mixes-acid-plants', title:'Lowering pH in Inert Potting Mixes for Acid Loving Plants', excerpt:'Healthy plants start with proper root zone pH. Blueberries, azaleas, camellias, and gardenias require acidic growing conditions to absorb nutrients properly.', date:'June 2024', readTime:'6 min read', category:'Plant Health', image:'https://images.unsplash.com/photo-1491002052546-bf38f186af56?w=800&q=80&fit=crop' },
  { slug:'lawn-soil-test-read-results', title:'How to Perform a Lawn Soil Test and Read the Results', excerpt:'Healthy grass starts below the surface. Many lawn problems in Texas are caused by poor soil conditions, not bad grass. A soil test helps identify these problems early.', date:'May 2024', readTime:'5 min read', category:'Lawn Care', image:'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=800&q=80&fit=crop' },
];

const categories = [...new Set(posts.map(p => p.category))];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const filtered = activeCategory === 'All' ? posts : posts.filter(p => p.category === activeCategory);

  return (
    <>
      <style>{`
        .blog-card-img { transition: transform .35s ease; }
        .blog-card:hover .blog-card-img { transform: scale(1.04); }
        .cat-pill { padding:7px 18px; border-radius:20px; font-size:13px; font-weight:600; cursor:pointer; border:none; font-family:var(--sans); transition:background .15s,color .15s; }
        .cat-pill.active { background:var(--green); color:white; }
        .cat-pill.inactive { background:white; color:var(--text-muted); border:1px solid var(--gray-100); }
        .cat-pill.inactive:hover { background:var(--green-xlight); color:var(--green-dark); }
      `}</style>

      {/* HERO */}
      <section style={{ background:'var(--green-deeper)', padding:'64px 0 52px' }}>
        <div className="container">
          <div className="eyebrow" style={{ color:'var(--green-light)' }}>Irrigation and Lawn Care Blog</div>
          <h1 style={{ fontFamily:'var(--serif)', fontSize:'clamp(30px,4vw,48px)', fontWeight:400, color:'white', marginBottom:'14px', marginTop:'8px' }}>
            Irrigation Tips and Guides for <em style={{ color:'var(--green-light)' }}>North Texas Homeowners</em>
          </h1>
          <p style={{ fontSize:'17px', color:'rgba(255,255,255,.72)', maxWidth:'560px', lineHeight:1.75 }}>
            Expert advice on sprinkler repair, installation, water-saving practices, lawn fertilization, and seasonal maintenance from the team at Sprinklers and Lawns.
          </p>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container">
          {/* Layout: main content + sidebar */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 280px', gap:'48px', alignItems:'start' }}>

            {/* LEFT — posts */}
            <div>
              {/* Category filter */}
              <div style={{ display:'flex', gap:'8px', flexWrap:'wrap', marginBottom:'32px', alignItems:'center' }}>
                <button className={`cat-pill ${activeCategory==='All'?'active':'inactive'}`} onClick={() => setActiveCategory('All')}>
                  All Posts ({posts.length})
                </button>
                {categories.map(cat => (
                  <button key={cat} className={`cat-pill ${activeCategory===cat?'active':'inactive'}`} onClick={() => setActiveCategory(cat)}>
                    {cat} ({posts.filter(p => p.category===cat).length})
                  </button>
                ))}
              </div>

              {/* Single column posts */}
              <div style={{ display:'flex', flexDirection:'column', gap:'24px' }}>
                {filtered.map(post => (
                  <Link key={post.slug} href={`/blog/${post.slug}`} className="blog-card"
                    style={{ textDecoration:'none', display:'flex', flexWrap:'wrap', gap:0, background:'white', borderRadius:'12px', overflow:'hidden', border:'1px solid var(--gray-100)', boxShadow:'0 1px 4px rgba(0,0,0,.06)', transition:'box-shadow .2s' }}>
                    {/* Image — left side */}
                    <div style={{ width:'clamp(160px,30%,220px)', minWidth:'160px', flexShrink:0, overflow:'hidden' }}>
                      <img src={post.image} alt={post.title} loading="lazy" className="blog-card-img"
                        style={{ width:'100%', height:'100%', objectFit:'cover', display:'block', minHeight:'160px' }} />
                    </div>
                    {/* Content — right side */}
                    <div style={{ padding:'20px 24px 20px 24px', flex:1, display:'flex', flexDirection:'column', justifyContent:'center' }}>
                      <div style={{ display:'flex', gap:'8px', marginBottom:'10px', flexWrap:'wrap', alignItems:'center' }}>
                        <span style={{ background:'var(--green-xlight)', color:'var(--green-dark)', fontSize:'11px', fontWeight:700, padding:'3px 10px', borderRadius:'20px' }}>{post.category}</span>
                        <span style={{ color:'var(--text-muted)', fontSize:'12px' }}>{post.date} · {post.readTime}</span>
                      </div>
                      <h2 style={{ fontFamily:'var(--serif)', fontSize:'20px', fontWeight:400, color:'var(--text)', marginBottom:'10px', lineHeight:1.3 }}>{post.title}</h2>
                      <p style={{ fontSize:'14px', color:'var(--text-muted)', lineHeight:1.68, flex:1 }}>{post.excerpt}</p>
                      <span style={{ color:'var(--green)', fontSize:'13px', fontWeight:600, marginTop:'14px', display:'inline-flex', alignItems:'center', gap:'4px' }}>
                        Read article →
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* RIGHT — sidebar */}
            <aside style={{ position:'sticky', top:'88px', display:'flex', flexDirection:'column', gap:'20px' }}>
              {/* Call card */}
              <div style={{ background:'var(--green)', borderRadius:'12px', padding:'24px', color:'white', textAlign:'center' }}>
                <div style={{ fontSize:'32px', marginBottom:'8px' }}>📞</div>
                <p style={{ fontSize:'12px', color:'rgba(255,255,255,.7)', fontWeight:700, textTransform:'uppercase', letterSpacing:'.08em', marginBottom:'6px' }}>Call Us Directly</p>
                <a href="tel:9727559019" style={{ fontFamily:'var(--serif)', fontSize:'22px', color:'white', display:'block', marginBottom:'6px', textDecoration:'none' }}>(972) 755-9019</a>
                <p style={{ fontSize:'13px', color:'rgba(255,255,255,.65)', marginBottom:'14px' }}>Same-day service available</p>
                <Link href="/book" style={{ display:'block', background:'white', color:'var(--green-dark)', fontFamily:'var(--sans)', fontWeight:700, fontSize:'14px', padding:'10px', borderRadius:'8px', textDecoration:'none' }}>
                  📅 Book Now
                </Link>
              </div>

              {/* Services */}
              <div className="card">
                <h3 style={{ fontFamily:'var(--sans)', fontSize:'14px', fontWeight:700, color:'var(--text)', marginBottom:'12px', textTransform:'uppercase', letterSpacing:'.06em' }}>Our Services</h3>
                <div style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
                  {[['Sprinkler Repair','/sprinkler-repair'],['Sprinkler Installation','/sprinkler-installation'],['Smart Controllers','/smart-controllers'],['Seasonal Maintenance','/seasonal-maintenance'],['Irrigation Design','/irrigation-design'],['Rain & Freeze Sensors','/rain-freeze-sensors']].map(([label,href]) => (
                    <Link key={href} href={href} style={{ fontSize:'14px', color:'var(--green-dark)', textDecoration:'none', fontWeight:500, display:'flex', alignItems:'center', gap:'5px' }}>
                      → {label}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Warranty & Terms */}
              <div className="card" style={{ background:'var(--green-xlight)', border:'1px solid var(--green-light)' }}>
                <h3 style={{ fontFamily:'var(--sans)', fontSize:'14px', fontWeight:700, color:'var(--green-dark)', marginBottom:'10px' }}>Important Info</h3>
                <div style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
                  <Link href="/warranty" style={{ fontSize:'14px', color:'var(--green-dark)', textDecoration:'none', fontWeight:600 }}>🛡️ Warranty Information</Link>
                  <Link href="/terms" style={{ fontSize:'14px', color:'var(--green-dark)', textDecoration:'none', fontWeight:600 }}>📋 Terms &amp; Conditions</Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container" style={{ position:'relative', zIndex:2 }}>
          <h2 style={{ fontFamily:'var(--serif)', fontSize:'clamp(26px,4vw,40px)', fontWeight:400, color:'white', marginBottom:'14px' }}>
            Have an Irrigation Question? <em style={{ color:'var(--green-light)' }}>Call Us Directly.</em>
          </h2>
          <p style={{ fontSize:'17px', color:'rgba(255,255,255,.72)', maxWidth:'500px', margin:'0 auto 32px', lineHeight:1.75 }}>
            Sprinklers and Lawns serves Dallas-Ft. Worth and surrounding North Texas communities.
          </p>
          <div style={{ display:'flex', gap:'16px', justifyContent:'center', flexWrap:'wrap' }}>
            <a href="tel:9727559019" className="btn-white" style={{ fontSize:'16px', padding:'14px 32px' }}>📞 Call (972) 755-9019</a>
            <Link href="/contact" className="btn-ghost" style={{ fontSize:'16px', padding:'14px 32px' }}>Get Free Quote</Link>
          </div>
        </div>
      </section>
    </>
  );
}