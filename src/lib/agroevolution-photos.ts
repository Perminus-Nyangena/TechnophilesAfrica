import macadamia from '@/assets/agroevolution/macadamia.webp.asset.json';
import cashews from '@/assets/agroevolution/cashews.webp.asset.json';
import groundnuts from '@/assets/agroevolution/groundnuts.webp.asset.json';
import coffee from '@/assets/agroevolution/coffee.webp.asset.json';
import mango from '@/assets/agroevolution/mango.webp.asset.json';
import banana from '@/assets/agroevolution/banana.webp.asset.json';
import powders from '@/assets/agroevolution/powders.webp.asset.json';

const base = '/agroevolution/processing';
export const agroEvolutionPhotos = [
  { id: 'macadamia', title: 'Roasted macadamia', url: macadamia.url, alt: 'Roasted macadamia kernels in a white bowl', to: `${base}/value-addition-factory`, group: 'factory' },
  { id: 'cashews', title: 'Roasted cashews', url: cashews.url, alt: 'Golden roasted cashew nuts in a white bowl', to: `${base}/value-addition-factory`, group: 'factory' },
  { id: 'groundnuts', title: 'Roasted groundnuts', url: groundnuts.url, alt: 'Shelled roasted groundnuts in a white bowl', to: `${base}/value-addition-factory`, group: 'factory' },
  { id: 'coffee', title: 'Coffee beans', url: coffee.url, alt: 'Roasted coffee beans in a white bowl', to: `${base}/value-addition-factory`, group: 'factory' },
  { id: 'mango', title: 'Natural Dried Mango', url: mango.url, alt: 'Golden dried mango slices in a white bowl', to: `${base}/export-products`, group: 'export' },
  { id: 'banana', title: 'Dried Banana', url: banana.url, alt: 'Dried banana chips in a white bowl', to: `${base}/export-products`, group: 'export' },
  { id: 'powders', title: 'Vegetable Flakes and Powders', url: powders.url, alt: 'Onion flakes, onion powder and tomato powder in separate white bowls', to: `${base}/export-products`, group: 'export' },
] as const;

export type AgroEvolutionPhoto = typeof agroEvolutionPhotos[number];