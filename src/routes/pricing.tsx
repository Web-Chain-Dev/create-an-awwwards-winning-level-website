import { createFileRoute } from '@tanstack/react-router';
import { PricingSection } from '../components/pricing-section';
import { StudioFooter } from '../components/studio-shell';
import { pageHead } from '../lib/studio-data';

export const Route = createFileRoute('/pricing')({
 head: () => pageHead('Pricing', 'High Cloud Wood studio pricing: starting points from USD 200+ to USD 1,400+ for websites and digital experiences.'),
 component: Pricing,
});
function Pricing() { return <><main id="main-content" className="pricing-page"><PricingSection/></main><StudioFooter/></>; }