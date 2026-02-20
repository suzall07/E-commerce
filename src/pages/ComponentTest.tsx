import { useState } from 'react'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Card from '../components/ui/Card'
import Skeleton from '../components/ui/Skeleton'
import Modal from '../components/ui/Modal'
import type { Product } from '../types'

function ComponentTest() {
  const [showModal, setShowModal] = useState(false)

  const sampleProduct: Product = {
    id: 1,
    title: 'Sample Product with a Long Title',
    price: 99.99,
    description: 'Test',
    category: 'electronics',
    image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg',
    rating: { rate: 4.5, count: 120 }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold">Component Test Page</h1>

        {/* Buttons */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Buttons</h2>
          <div className="flex gap-3 flex-wrap">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="ghost">Ghost</Button>
            <Button loading>Loading</Button>
            <Button disabled>Disabled</Button>
          </div>
          <div className="flex gap-3 flex-wrap">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </div>
        </section>

        {/* Inputs */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Inputs</h2>
          <Input label="Username" placeholder="Enter username" />
          <Input label="Email" type="email" helperText="We'll never share your email" />
          <Input label="Password" type="password" error="Password is too short" />
        </section>

        {/* Card */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Product Card</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <Card product={sampleProduct} onClick={() => alert('Card clicked!')} />
            <Skeleton variant="card" />
          </div>
        </section>

        {/* Modal */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Modal</h2>
          <Button onClick={() => setShowModal(true)}>Open Modal</Button>
          <Modal
            isOpen={showModal}
            onClose={() => setShowModal(false)}
            title="Test Modal"
          >
            <p>This is a modal dialog. Press ESC or click outside to close.</p>
          </Modal>
        </section>
      </div>
    </div>
  )
}

export default ComponentTest