import type { Metadata } from 'next'
import Library from '@/components/biblioteca/Library'

export const metadata: Metadata = {
  title: 'Biblioteca de trabajos | Natural Veneers',
  description:
    'Casos reales de Natural Veneers por tipo de carilla: estratificadas, maquilladas y feldespato puro.',
}

export default function BibliotecaPage() {
  return <Library />
}
