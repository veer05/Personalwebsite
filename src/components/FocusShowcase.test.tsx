import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { FocusShowcase } from './FocusShowcase'

describe('FocusShowcase', () => {
  it('supports keyboard switching between pillars', async () => {
    const user = userEvent.setup()
    render(<FocusShowcase />)

    const agents = screen.getByRole('tab', { name: /ai agents/i })
    expect(screen.getByRole('tablist', { name: /focus pillars/i })).toBeInTheDocument()
    agents.focus()
    await user.keyboard('{ArrowRight}')

    expect(screen.getByRole('tab', { name: /classification/i })).toHaveAttribute(
      'aria-selected',
      'true',
    )
  })
})
