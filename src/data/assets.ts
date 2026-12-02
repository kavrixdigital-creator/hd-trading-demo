import heroImg from '../assets/images/hero_fragrance_atelier_1796204871400.jpg';
import oilImg from '../assets/images/oil_oud_apothecary_1796204871914.jpg';
import bottleImg from '../assets/images/bottle_emerald_flacon_1796204871740.jpg';
import capImg from '../assets/images/cap_champagne_closure_1796204871974.jpg';
import pumpImg from '../assets/images/pump_atomizer_mist_1796204871879.jpg';
import packagingImg from '../assets/images/packaging_forest_coffret_1796204872643.jpg';
import {StudioImageKey} from '../types/catalogue';

export const STUDIO_IMAGES: Record<
  StudioImageKey,
  {src: string; alt: string; label: string}
> = {
  hero: {
    src: heroImg,
    alt: 'Illustrative composition of crystal perfume flacons, brushed champagne gold caps, amber fragrance oil dropper, and deep forest green presentation box on travertine stone',
    label: 'Illustrative Atelier Composition',
  },
  oil: {
    src: oilImg,
    alt: 'Illustrative dark amber apothecary bottle with glass pipette beside agarwood chips and saffron threads on stone',
    label: 'Illustrative Fragrance Oil Studio Study',
  },
  bottle: {
    src: bottleImg,
    alt: 'Illustrative heavy-base clear and smoked forest green crystal perfume flacons on limestone pedestal',
    label: 'Illustrative Glass Flacon Study',
  },
  cap: {
    src: capImg,
    alt: 'Illustrative brushed champagne gold and matte black knurled cylindrical perfume bottle caps arranged on travertine',
    label: 'Illustrative Closure Hardware Study',
  },
  pump: {
    src: pumpImg,
    alt: 'Illustrative fine-mist crimp spray pumps and refillable travel atomizers in champagne brass and matte black',
    label: 'Illustrative Atomizer & Pump Study',
  },
  packaging: {
    src: packagingImg,
    alt: 'Illustrative matte forest green rigid magnetic perfume presentation box with ivory suede interior on travertine stone',
    label: 'Illustrative Rigid Coffret Study',
  },
};
