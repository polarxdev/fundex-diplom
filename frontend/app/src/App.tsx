import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import DashboardPage from './pages/DashboardPage'
import HowitworksPage from './pages/HowitworksPage'
import NewsPage from './pages/NewsPage'
import InvestorProfilePage from './pages/InvestorProfilePage'
import CompanyProfilePage from './pages/CompanyProfilePage'
import CompanyIssuePage from './pages/CompanyIssuePage'
import CompanyRegistrationPage from './pages/CompanyRegistrationPage'
import CompanyDetailPage from './pages/CompanyDetailPage'
import CompanyDividendsPage from './pages/CompanyDividendsPage'
import InvestorDividendsPage from './pages/InvestorDividendsPage'
import SecondaryMarketPage from './pages/SecondaryMarketPage'
import AnalyticsPage from './pages/AnalyticsPage'
import AdminPage from './pages/AdminPage'
import { WalletWatcher } from './components/WalletWatcher'


function App() {
  return (
    <BrowserRouter>
      <WalletWatcher/>
      <Routes>
        <Route path='/' element={<Navigate to='/dashboard' replace/>}/>
        <Route path='/dashboard' element={<DashboardPage/>} />
        <Route path='/howitworks' element={<HowitworksPage/>} />
        <Route path='/news' element={<NewsPage/>} />
        <Route path='/investor/profile' element={<InvestorProfilePage/>} />
        <Route path='/investor/dividends' element={<InvestorDividendsPage/>} />
        <Route path='/investor/analytics' element={<AnalyticsPage/>} />
        <Route path='/company/profile' element={<CompanyProfilePage/>} />
        <Route path='/company/issue' element={<CompanyIssuePage/>} />
        <Route path='/company/register' element={<CompanyRegistrationPage/>} />
        <Route path='/company/dividends' element={<CompanyDividendsPage/>} />
        <Route path='/company/:id' element={<CompanyDetailPage/>} />
        <Route path='/market' element={<SecondaryMarketPage/>} />
        <Route path='/admin' element={<AdminPage/>} />
        <Route path='/home' element={<Navigate to ='/dashboard' replace/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
