import type { JSX } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

import { HomeScreen } from './pages/HomeScreen';
import { BillPayPage } from './pages/stubs/BillPayPage';
import { RechargePage } from './pages/stubs/RechargePage';
import { RewardsPage } from './pages/stubs/RewardsPage';

export default function App(): JSX.Element {
  return (
    <Routes>
      <Route path="/" element={<HomeScreen />} />
      <Route path="/recharge" element={<RechargePage />} />
      <Route path="/billpay" element={<BillPayPage />} />
      <Route path="/rewards" element={<RewardsPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
