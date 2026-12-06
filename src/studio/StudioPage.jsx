import { Studio } from 'sanity';
import config from './sanity.config';

// Studio Sanity embarqué dans Vite/React
export default function StudioPage() {
  return (
    <div style={{ height: '100vh' }}>
      <Studio config={config} />
    </div>
  );
}
