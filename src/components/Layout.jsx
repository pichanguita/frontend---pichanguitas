import React from 'react'
import Header from './Header'
import Footer from './Footer'
import WhatsAppFloat from './WhatsAppFloat'

const Layout = ({ children, onOpenBooking }) => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header onOpenBooking={onOpenBooking} />
      {/* Espaciador para compensar el header fijo */}
      <div className="h-[72px] sm:h-[80px]" />
      <main className="flex-grow">{children}</main>
      <Footer onOpenBooking={onOpenBooking} />
      <WhatsAppFloat />
    </div>
  )
}

export default Layout
