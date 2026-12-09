import 'braid-design-system/reset';
import '../styles/global.css';

import { BraidProvider } from 'braid-design-system';
import seekJobs from 'braid-design-system/themes/seekJobs';
import { StrictMode } from 'react';
import { Routes, Route } from 'react-router-dom';
import loadable from 'sku/@loadable/component';

const Home = loadable(() => import('../components/OnlineResume'));
const PrintableResume = loadable(() => import('../components/PrintableResume'));

export default () => (
  <StrictMode>
    <BraidProvider theme={seekJobs}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/printable" element={<PrintableResume />} />
      </Routes>
    </BraidProvider>
  </StrictMode>
);
