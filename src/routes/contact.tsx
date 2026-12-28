import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '../lib/studio-data';
import { ContactForm, StudioFooter } from '../components/studio-shell';
export const Route=createFileRoute('/contact')({head:()=>pageHead('Let’s talk','Tell High Cloud Wood what you are imagining. Contact-form demonstration for a new web or mobile experience.'),component:Contact});
function Contact(){return <><main id="main-content" className="page-main scene-pink"><p className="eyebrow">GOOD THINGS START WITH A SENTENCE.</p><h1>What are you<br/><em>imagining?</em></h1><p className="page-intro">A website with a point of view. An app people love to use. Something nobody’s quite seen before.</p><ContactForm/></main><StudioFooter/></>}
