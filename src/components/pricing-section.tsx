import { Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { pricingTiers } from '../lib/studio-data';

export function PricingSection() {
 return <section id="pricing" className="pricing-section scene-blue" aria-labelledby="pricing-title">
  <div className="pricing-topline"><span>SMALL STARTS. BIG POSSIBILITIES.</span><span>PRICING / USD</span></div>
  <div className="pricing-heading"><h2 id="pricing-title">Big ideas.<br/><em>Clear starting points.</em></h2><p>From a first impression to a whole new digital world. Choose a starting point. We’ll shape the scope together.</p></div>
  <div className="pricing-grid">{pricingTiers.map((tier,i)=><article className={`pricing-card ${i===1?'pricing-featured':''}`} key={tier.name}>
   <div className="pricing-card-top"><span>0{i+1} / {tier.name.toUpperCase()}</span><ArrowUpRight size={25}/></div>
   <h3>{tier.name}</h3><p className="pricing-description">{tier.description}</p>
   <div className="pricing-amount"><span>FROM / USD</span><strong>${tier.price.toLocaleString('en-US')}<sup>+</sup></strong></div>
   <ul>{tier.features.map(feature=><li key={feature}>{feature}</li>)}</ul>
   <Link to="/contact" className="pricing-link">Let’s talk {tier.name.toLowerCase()} <ArrowUpRight size={19}/></Link>
  </article>)}</div>
  <p className="pricing-note">Starting prices in USD, not fixed quotes. Final pricing depends on scope, complexity and requirements. No payment is taken here.</p>
 </section>;
}