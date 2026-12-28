import { createFileRoute } from '@tanstack/react-router';
import ImmersiveHome from '../components/immersive-home';
import { pageHead } from '../lib/studio-data';
export const Route=createFileRoute('/')({head:()=>pageHead('Independent digital studio','Websites, mobile apps and unexpected digital experiences. An immersive journey through High Cloud Wood.'),component:ImmersiveHome});
