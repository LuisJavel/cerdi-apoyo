import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Products from './components/Products'
import CreditSimulator from './components/CreditSimulator'
import SavingsSimulator from './components/SavingsSimulator'
import Trust from './components/Trust'
import Campaigns from './components/Campaigns'
import Contact from './components/Contact'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Products />
        <CreditSimulator />
        <SavingsSimulator />
        <Trust />
        <Campaigns />
        <Contact />
      </main>
    </>
  )
}
