import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ContactForm } from '../components/studio-shell';
import { projects, images, scenes, featuredProjects, pricingTiers } from '../lib/studio-data';
afterEach(()=>{cleanup();vi.restoreAllMocks();});
describe('Studio requirements',()=>{
 it('offers starting tiers spanning the owner’s USD 200+ to USD 1,400+ range',()=>{expect(pricingTiers[0]?.price).toBe(200);expect(pricingTiers.at(-1)?.price).toBe(1400);expect(pricingTiers.every(tier=>tier.price>=200&&tier.price<=1400)).toBe(true);});
 it('features four homepage projects while retaining the full ten-project collection',()=>{expect(featuredProjects).toHaveLength(4);expect(projects).toHaveLength(10);expect(featuredProjects.every(project=>projects.includes(project))).toBe(true);});
 it('includes each of the ten supplied businesses exactly once',()=>{expect(projects.map(p=>p.name)).toEqual(['ZaavG','Onigiri-A','Copenhagen Slow','Sunstone Dental','Pillar Coffee','Casa Arrona','Nami Yoga Studio','surfaway.co','lievitomadrearg.com','Familjen']);expect(new Set(projects.map(p=>p.slug)).size).toBe(10);});
 it('keeps all eleven scenes and thirty editorial images available',()=>{expect(scenes).toHaveLength(11);expect(images).toHaveLength(30);expect(images.every(src=>src.startsWith('/__l5e/assets-v1/'))).toBe(true);expect(new Set(images).size).toBe(30);});
 it('never sends or saves the demonstration form and states the outcome truthfully',()=>{const network=vi.spyOn(globalThis,'fetch');const storage=vi.spyOn(Storage.prototype,'setItem');render(<ContactForm/>);fireEvent.change(screen.getByLabelText('Your name'),{target:{value:'Visitor'}});fireEvent.change(screen.getByLabelText('What you need'),{target:{value:'an app'}});fireEvent.change(screen.getByLabelText('Your email'),{target:{value:'visitor@example.com'}});fireEvent.submit(screen.getByRole('button',{name:/Preview the ending/}).closest('form')!);expect(screen.getByRole('status').textContent).toContain('Your message was not sent.');expect(network).not.toHaveBeenCalled();expect(storage).not.toHaveBeenCalled();fireEvent.click(screen.getByRole('button',{name:/Return to the form/}));expect(screen.queryByRole('status')).toBeNull();});
});
